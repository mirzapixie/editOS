# Reference SFX stem: removes the voice from a reference reel, keeps its SFX + music bed.
# Usage: python3 -I sfx_from_reference.py ref_audio.m4a sfx.wav voice.wav UVR-MDX-NET-Inst_HQ_3.onnx
# Model: https://github.com/TRvlvr/model_repo/releases/download/all_public_uvr_models/UVR-MDX-NET-Inst_HQ_3.onnx
# Needs: numpy torch onnxruntime soundfile, ffmpeg. 44.1 kHz, n_fft 6144, compensate 1.022.
import sys, numpy as np, torch, onnxruntime as ort, subprocess, soundfile as sf
inp, out_inst, out_voc, model = sys.argv[1:5]
sr=44100
raw=subprocess.run(['ffmpeg','-v','error','-i',inp,'-ac','2','-ar',str(sr),'-f','f32le','-'],capture_output=True).stdout
mix=np.frombuffer(raw,np.float32).reshape(-1,2).T.copy()
n_fft,hop,dim_f,dim_t=6144,1024,3072,256
chunk=hop*(dim_t-1); trim=n_fft//2; gen=chunk-2*trim
win=torch.hann_window(n_fft,periodic=True)
sess=ort.InferenceSession(model)
L=mix.shape[1]; pad=gen-L%gen
m=np.concatenate([np.zeros((2,trim)),mix,np.zeros((2,pad)),np.zeros((2,trim))],1)
outs=[]
for i in range(0,L+pad,gen):
    w=torch.tensor(m[:,i:i+chunk],dtype=torch.float32)
    X=torch.stft(w,n_fft,hop,window=win,center=True,return_complex=True)
    X=torch.view_as_real(X).permute(0,3,1,2).reshape(1,4,n_fft//2+1,dim_t)[:,:,:dim_f]
    Y=torch.tensor(sess.run(None,{'input':X.numpy()})[0])
    Y=torch.cat([Y,torch.zeros(1,4,n_fft//2+1-dim_f,dim_t)],2)
    Y=Y.reshape(2,2,n_fft//2+1,dim_t).permute(0,2,3,1).contiguous()
    y=torch.istft(torch.view_as_complex(Y),n_fft,hop,window=win,center=True,length=chunk)
    outs.append(y[:,trim:-trim].numpy())
inst=np.concatenate(outs,1)[:,:L]*1.022
sf.write(out_inst,inst.T,sr); sf.write(out_voc,(mix-inst).T,sr)
print('ok',L/sr)
