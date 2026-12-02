"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[57714],{17963:(e,t,r)=>{r.d(t,{A:()=>o});var s=r(14232);let n=function(){for(var e=arguments.length,t=Array(e),r=0;r<e;r++)t[r]=arguments[r];return t.filter((e,t,r)=>!!e&&""!==e.trim()&&r.indexOf(e)===t).join(" ").trim()};var i={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};let a=(0,s.forwardRef)((e,t)=>{let{color:r="currentColor",size:a=24,strokeWidth:o=2,absoluteStrokeWidth:l,className:c="",children:h,iconNode:u,...f}=e;return(0,s.createElement)("svg",{ref:t,...i,width:a,height:a,stroke:r,strokeWidth:l?24*Number(o)/Number(a):o,className:n("lucide",c),...f},[...u.map(e=>{let[t,r]=e;return(0,s.createElement)(t,r)}),...Array.isArray(h)?h:[h]])}),o=(e,t)=>{let r=(0,s.forwardRef)((r,i)=>{let{className:o,...l}=r;return(0,s.createElement)(a,{ref:i,iconNode:t,className:n("lucide-".concat(e.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()),o),...l})});return r.displayName="".concat(e),r}},19204:(e,t,r)=>{r.d(t,{G:()=>h});var s=r(61574),n=r(91200),i=r(90050),a=r(50181),o=r(21338);function l(e,t){let r=(0,o.d)(t()),s=()=>r.set(t());return s(),(0,a.E)(()=>{let t=()=>i.Gt.preRender(s,!1,!0),r=e.map(e=>e.on("change",t));return()=>{r.forEach(e=>e()),(0,i.WG)(s)}}),r}var c=r(43903);function h(e,t,r,n){if("function"==typeof e){c.bt.current=[],e();let t=l(c.bt.current,e);return c.bt.current=void 0,t}let i="function"==typeof t?t:function(...e){let t=!Array.isArray(e[0]),r=t?0:-1,n=e[0+r],i=e[1+r],a=e[2+r],o=e[3+r],l=(0,s.G)(i,a,o);return t?l(n):l}(t,r,n);return Array.isArray(e)?u(e,i):u([e],([e])=>i(e))}function u(e,t){let r=(0,n.M)(()=>[]);return l(e,()=>{r.length=0;let s=e.length;for(let t=0;t<s;t++)r[t]=e[t].get();return t(r)})}},21338:(e,t,r)=>{r.d(t,{d:()=>o});var s=r(43903),n=r(14232),i=r(39751),a=r(91200);function o(e){let t=(0,a.M)(()=>(0,s.OQ)(e)),{isStatic:r}=(0,n.useContext)(i.Q);if(r){let[,r]=(0,n.useState)(e);(0,n.useEffect)(()=>t.on("change",r),[])}return t}},21355:(e,t,r)=>{r.d(t,{A:()=>s});let s=(0,r(17963).A)("FileText",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]])},23478:(e,t,r)=>{r.d(t,{A:()=>s});let s=(0,r(17963).A)("Video",[["path",{d:"m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5",key:"ftymec"}],["rect",{x:"2",y:"6",width:"14",height:"12",rx:"2",key:"158x01"}]])},24270:(e,t,r)=>{r.d(t,{A:()=>s});let s=(0,r(17963).A)("Music",[["path",{d:"M9 18V5l12-2v13",key:"1jmyc2"}],["circle",{cx:"6",cy:"18",r:"3",key:"fqmcym"}],["circle",{cx:"18",cy:"16",r:"3",key:"1hluhg"}]])},28249:(e,t,r)=>{r.d(t,{A:()=>s});let s=(0,r(17963).A)("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]])},48434:(e,t,r)=>{r.d(t,{ny:()=>g});class s{static floatTo16BitPCM(e){let t=new ArrayBuffer(2*e.length),r=new DataView(t),s=0;for(let t=0;t<e.length;t++,s+=2){let n=Math.max(-1,Math.min(1,e[t]));r.setInt16(s,n<0?32768*n:32767*n,!0)}return t}static mergeBuffers(e,t){let r=new Uint8Array(e.byteLength+t.byteLength);return r.set(new Uint8Array(e),0),r.set(new Uint8Array(t),e.byteLength),r.buffer}_packData(e,t){return[new Uint8Array([t,t>>8]),new Uint8Array([t,t>>8,t>>16,t>>24])][e]}pack(e,t){if(t?.bitsPerSample)if(t?.channels){if(!t?.data)throw Error('Missing "data"')}else throw Error('Missing "channels"');else throw Error('Missing "bitsPerSample"');let{bitsPerSample:r,channels:s,data:n}=t,i=new Blob(["RIFF",this._packData(1,52),"WAVE","fmt ",this._packData(1,16),this._packData(0,1),this._packData(0,s.length),this._packData(1,e),this._packData(1,e*s.length*r/8),this._packData(0,s.length*r/8),this._packData(0,r),"data",this._packData(1,s[0].length*s.length*r/8),n],{type:"audio/mpeg"}),a=URL.createObjectURL(i);return{blob:i,url:a,channelCount:s.length,sampleRate:e,duration:n.byteLength/(s.length*e*2)}}}globalThis.WavPacker=s;let n=[4186.01,4434.92,4698.63,4978.03,5274.04,5587.65,5919.91,6271.93,6644.88,7040,7458.62,7902.13],i=["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"],a=[],o=[];for(let e=1;e<=8;e++)for(let t=0;t<n.length;t++){let r=n[t];a.push(r/Math.pow(2,8-e)),o.push(i[t]+e)}let l=a.filter((e,t)=>a[t]>32&&a[t]<2e3),c=o.filter((e,t)=>a[t]>32&&a[t]<2e3);class h{static getFrequencies(e,t,r,s="frequency",n=-100,i=-30){let h,u,f;r||(r=new Float32Array(e.frequencyBinCount),e.getFloatFrequencyData(r));let d=1/r.length*(t/2);if("music"===s||"voice"===s){let e="voice"===s?l:a,t=Array(e.length).fill(n);for(let s=0;s<r.length;s++){let n=s*d,i=r[s];for(let r=e.length-1;r>=0;r--)if(n>e[r]){t[r]=Math.max(t[r],i);break}}h=t,u="voice"===s?l:a,f="voice"===s?c:o}else f=(u=(h=Array.from(r)).map((e,t)=>d*t)).map(e=>`${e.toFixed(2)} Hz`);return{values:new Float32Array(h.map(e=>Math.max(0,Math.min((e-n)/(i-n),1)))),frequencies:u,labels:f}}constructor(e,t=null){if(this.fftResults=[],t){let{length:r,sampleRate:s}=t,n=new OfflineAudioContext({length:r,sampleRate:s}),i=n.createBufferSource();i.buffer=t;let a=n.createAnalyser();a.fftSize=8192,a.smoothingTimeConstant=.1,i.connect(a);let o=1/60,l=r/s,c=e=>{let t=o*e;t<l&&n.suspend(t).then(()=>{let t=new Float32Array(a.frequencyBinCount);a.getFloatFrequencyData(t),this.fftResults.push(t),c(e+1)}),1===e?n.startRendering():n.resume()};i.start(0),c(1),this.audio=e,this.context=n,this.analyser=a,this.sampleRate=s,this.audioBuffer=t}else{let t=new AudioContext,r=t.createMediaElementSource(e),s=t.createAnalyser();s.fftSize=8192,s.smoothingTimeConstant=.1,r.connect(s),s.connect(t.destination),this.audio=e,this.context=t,this.analyser=s,this.sampleRate=this.context.sampleRate,this.audioBuffer=null}}getFrequencies(e="frequency",t=-100,r=-30){let s=null;if(this.audioBuffer&&this.fftResults.length){let e=Math.min(this.audio.currentTime/this.audio.duration*this.fftResults.length|0,this.fftResults.length-1);s=this.fftResults[e]}return h.getFrequencies(this.analyser,this.sampleRate,s,e,t,r)}async resumeIfSuspended(){return"suspended"===this.context.state&&await this.context.resume(),!0}}globalThis.AudioAnalysis=h;let u=new Blob([`
class StreamProcessor extends AudioWorkletProcessor {
  constructor() {
    super();
    this.hasStarted = false;
    this.hasInterrupted = false;
    this.outputBuffers = [];
    this.bufferLength = 128;
    this.write = { buffer: new Float32Array(this.bufferLength), trackId: null };
    this.writeOffset = 0;
    this.trackSampleOffsets = {};
    this.port.onmessage = (event) => {
      if (event.data) {
        const payload = event.data;
        if (payload.event === 'write') {
          const int16Array = payload.buffer;
          const float32Array = new Float32Array(int16Array.length);
          for (let i = 0; i < int16Array.length; i++) {
            float32Array[i] = int16Array[i] / 0x8000; // Convert Int16 to Float32
          }
          this.writeData(float32Array, payload.trackId);
        } else if (
          payload.event === 'offset' ||
          payload.event === 'interrupt'
        ) {
          const requestId = payload.requestId;
          const trackId = this.write.trackId;
          const offset = this.trackSampleOffsets[trackId] || 0;
          this.port.postMessage({
            event: 'offset',
            requestId,
            trackId,
            offset,
          });
          if (payload.event === 'interrupt') {
            this.hasInterrupted = true;
          }
        } else {
          throw new Error(\`Unhandled event "\${payload.event}"\`);
        }
      }
    };
  }

  writeData(float32Array, trackId = null) {
    let { buffer } = this.write;
    let offset = this.writeOffset;
    for (let i = 0; i < float32Array.length; i++) {
      buffer[offset++] = float32Array[i];
      if (offset >= buffer.length) {
        this.outputBuffers.push(this.write);
        this.write = { buffer: new Float32Array(this.bufferLength), trackId };
        buffer = this.write.buffer;
        offset = 0;
      }
    }
    this.writeOffset = offset;
    return true;
  }

  process(inputs, outputs, parameters) {
    const output = outputs[0];
    const outputChannelData = output[0];
    const outputBuffers = this.outputBuffers;
    if (this.hasInterrupted) {
      this.port.postMessage({ event: 'stop' });
      return false;
    } else if (outputBuffers.length) {
      this.hasStarted = true;
      const { buffer, trackId } = outputBuffers.shift();
      for (let i = 0; i < outputChannelData.length; i++) {
        outputChannelData[i] = buffer[i] || 0;
      }
      if (trackId) {
        this.trackSampleOffsets[trackId] =
          this.trackSampleOffsets[trackId] || 0;
        this.trackSampleOffsets[trackId] += buffer.length;
      }
      return true;
    } else if (this.hasStarted) {
      this.port.postMessage({ event: 'stop' });
      return false;
    } else {
      return true;
    }
  }
}

registerProcessor('stream_processor', StreamProcessor);
`],{type:"application/javascript"}),f=URL.createObjectURL(u);class d{constructor({sampleRate:e=44100}={}){this.scriptSrc=f,this.sampleRate=e,this.context=null,this.stream=null,this.analyser=null,this.trackSampleOffsets={},this.interruptedTrackIds={}}async connect(){this.context=new AudioContext({sampleRate:this.sampleRate}),"suspended"===this.context.state&&await this.context.resume();try{await this.context.audioWorklet.addModule(this.scriptSrc)}catch(e){throw console.error(e),Error(`Could not add audioWorklet module: ${this.scriptSrc}`)}let e=this.context.createAnalyser();return e.fftSize=8192,e.smoothingTimeConstant=.1,this.analyser=e,!0}getFrequencies(e="frequency",t=-100,r=-30){if(!this.analyser)throw Error("Not connected, please call .connect() first");return h.getFrequencies(this.analyser,this.sampleRate,null,e,t,r)}_start(){let e=new AudioWorkletNode(this.context,"stream_processor");return e.connect(this.context.destination),e.port.onmessage=t=>{let{event:r}=t.data;if("stop"===r)e.disconnect(),this.stream=null;else if("offset"===r){let{requestId:e,trackId:r,offset:s}=t.data,n=s/this.sampleRate;this.trackSampleOffsets[e]={trackId:r,offset:s,currentTime:n}}},this.analyser.disconnect(),e.connect(this.analyser),this.stream=e,!0}add16BitPCM(e,t="default"){let r;if("string"!=typeof t)throw Error("trackId must be a string");if(!this.interruptedTrackIds[t]){if(this.stream||this._start(),e instanceof Int16Array)r=e;else if(e instanceof ArrayBuffer)r=new Int16Array(e);else throw Error("argument must be Int16Array or ArrayBuffer");return this.stream.port.postMessage({event:"write",buffer:r,trackId:t}),r}}async getTrackSampleOffset(e=!1){let t;if(!this.stream)return null;let r=crypto.randomUUID();for(this.stream.port.postMessage({event:e?"interrupt":"offset",requestId:r});!t;)t=this.trackSampleOffsets[r],await new Promise(e=>setTimeout(()=>e(),1));let{trackId:s}=t;return e&&s&&(this.interruptedTrackIds[s]=!0),t}async interrupt(){return this.getTrackSampleOffset(!0)}}globalThis.WavStreamPlayer=d;let p=new Blob([`
class AudioProcessor extends AudioWorkletProcessor {

  constructor() {
    super();
    this.port.onmessage = this.receive.bind(this);
    this.initialize();
  }

  initialize() {
    this.foundAudio = false;
    this.recording = false;
    this.chunks = [];
  }

  /**
   * Concatenates sampled chunks into channels
   * Format is chunk[Left[], Right[]]
   */
  readChannelData(chunks, channel = -1, maxChannels = 9) {
    let channelLimit;
    if (channel !== -1) {
      if (chunks[0] && chunks[0].length - 1 < channel) {
        throw new Error(
          \`Channel \${channel} out of range: max \${chunks[0].length}\`
        );
      }
      channelLimit = channel + 1;
    } else {
      channel = 0;
      channelLimit = Math.min(chunks[0] ? chunks[0].length : 1, maxChannels);
    }
    const channels = [];
    for (let n = channel; n < channelLimit; n++) {
      const length = chunks.reduce((sum, chunk) => {
        return sum + chunk[n].length;
      }, 0);
      const buffers = chunks.map((chunk) => chunk[n]);
      const result = new Float32Array(length);
      let offset = 0;
      for (let i = 0; i < buffers.length; i++) {
        result.set(buffers[i], offset);
        offset += buffers[i].length;
      }
      channels[n] = result;
    }
    return channels;
  }

  /**
   * Combines parallel audio data into correct format,
   * channels[Left[], Right[]] to float32Array[LRLRLRLR...]
   */
  formatAudioData(channels) {
    if (channels.length === 1) {
      // Simple case is only one channel
      const float32Array = channels[0].slice();
      const meanValues = channels[0].slice();
      return { float32Array, meanValues };
    } else {
      const float32Array = new Float32Array(
        channels[0].length * channels.length
      );
      const meanValues = new Float32Array(channels[0].length);
      for (let i = 0; i < channels[0].length; i++) {
        const offset = i * channels.length;
        let meanValue = 0;
        for (let n = 0; n < channels.length; n++) {
          float32Array[offset + n] = channels[n][i];
          meanValue += channels[n][i];
        }
        meanValues[i] = meanValue / channels.length;
      }
      return { float32Array, meanValues };
    }
  }

  /**
   * Converts 32-bit float data to 16-bit integers
   */
  floatTo16BitPCM(float32Array) {
    const buffer = new ArrayBuffer(float32Array.length * 2);
    const view = new DataView(buffer);
    let offset = 0;
    for (let i = 0; i < float32Array.length; i++, offset += 2) {
      let s = Math.max(-1, Math.min(1, float32Array[i]));
      view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7fff, true);
    }
    return buffer;
  }

  /**
   * Retrieves the most recent amplitude values from the audio stream
   * @param {number} channel
   */
  getValues(channel = -1) {
    const channels = this.readChannelData(this.chunks, channel);
    const { meanValues } = this.formatAudioData(channels);
    return { meanValues, channels };
  }

  /**
   * Exports chunks as an audio/wav file
   */
  export() {
    const channels = this.readChannelData(this.chunks);
    const { float32Array, meanValues } = this.formatAudioData(channels);
    const audioData = this.floatTo16BitPCM(float32Array);
    return {
      meanValues: meanValues,
      audio: {
        bitsPerSample: 16,
        channels: channels,
        data: audioData,
      },
    };
  }

  receive(e) {
    const { event, id } = e.data;
    let receiptData = {};
    switch (event) {
      case 'start':
        this.recording = true;
        break;
      case 'stop':
        this.recording = false;
        break;
      case 'clear':
        this.initialize();
        break;
      case 'export':
        receiptData = this.export();
        break;
      case 'read':
        receiptData = this.getValues();
        break;
      default:
        break;
    }
    // Always send back receipt
    this.port.postMessage({ event: 'receipt', id, data: receiptData });
  }

  sendChunk(chunk) {
    const channels = this.readChannelData([chunk]);
    const { float32Array, meanValues } = this.formatAudioData(channels);
    const rawAudioData = this.floatTo16BitPCM(float32Array);
    const monoAudioData = this.floatTo16BitPCM(meanValues);
    this.port.postMessage({
      event: 'chunk',
      data: {
        mono: monoAudioData,
        raw: rawAudioData,
      },
    });
  }

  process(inputList, outputList, parameters) {
    // Copy input to output (e.g. speakers)
    // Note that this creates choppy sounds with Mac products
    const sourceLimit = Math.min(inputList.length, outputList.length);
    for (let inputNum = 0; inputNum < sourceLimit; inputNum++) {
      const input = inputList[inputNum];
      const output = outputList[inputNum];
      const channelCount = Math.min(input.length, output.length);
      for (let channelNum = 0; channelNum < channelCount; channelNum++) {
        input[channelNum].forEach((sample, i) => {
          output[channelNum][i] = sample;
        });
      }
    }
    const inputs = inputList[0];
    // There's latency at the beginning of a stream before recording starts
    // Make sure we actually receive audio data before we start storing chunks
    let sliceIndex = 0;
    if (!this.foundAudio) {
      for (const channel of inputs) {
        sliceIndex = 0; // reset for each channel
        if (this.foundAudio) {
          break;
        }
        if (channel) {
          for (const value of channel) {
            if (value !== 0) {
              // find only one non-zero entry in any channel
              this.foundAudio = true;
              break;
            } else {
              sliceIndex++;
            }
          }
        }
      }
    }
    if (inputs && inputs[0] && this.foundAudio && this.recording) {
      // We need to copy the TypedArray, because the \`process\`
      // internals will reuse the same buffer to hold each input
      const chunk = inputs.map((input) => input.slice(sliceIndex));
      this.chunks.push(chunk);
      this.sendChunk(chunk);
    }
    return true;
  }
}

registerProcessor('audio_processor', AudioProcessor);
`],{type:"application/javascript"}),m=URL.createObjectURL(p);class g{constructor({sampleRate:e=44100,outputToSpeakers:t=!1,debug:r=!1}={}){this.scriptSrc=m,this.sampleRate=e,this.outputToSpeakers=t,this.debug=!!r,this._deviceChangeCallback=null,this._devices=[],this.stream=null,this.processor=null,this.source=null,this.node=null,this.recording=!1,this._lastEventId=0,this.eventReceipts={},this.eventTimeout=5e3,this._chunkProcessor=()=>{},this._chunkProcessorSize=void 0,this._chunkProcessorBuffer={raw:new ArrayBuffer(0),mono:new ArrayBuffer(0)}}static async decode(e,t=44100,r=-1){let n,i,a=new AudioContext({sampleRate:t});if(e instanceof Blob){if(-1!==r)throw Error('Can not specify "fromSampleRate" when reading from Blob');i=e,n=await i.arrayBuffer()}else if(e instanceof ArrayBuffer){if(-1!==r)throw Error('Can not specify "fromSampleRate" when reading from ArrayBuffer');i=new Blob([n=e],{type:"audio/wav"})}else{let t,a;if(e instanceof Int16Array){a=e,t=new Float32Array(e.length);for(let r=0;r<e.length;r++)t[r]=e[r]/32768}else if(e instanceof Float32Array)t=e;else if(e instanceof Array)t=new Float32Array(e);else throw Error('"audioData" must be one of: Blob, Float32Arrray, Int16Array, ArrayBuffer, Array<number>');if(-1===r)throw Error('Must specify "fromSampleRate" when reading from Float32Array, In16Array or Array');if(r<3e3)throw Error('Minimum "fromSampleRate" is 3000 (3kHz)');a||(a=s.floatTo16BitPCM(t));let o={bitsPerSample:16,channels:[t],data:a};i=new s().pack(r,o).blob,n=await i.arrayBuffer()}let o=await a.decodeAudioData(n),l=o.getChannelData(0),c=URL.createObjectURL(i);return{blob:i,url:c,values:l,audioBuffer:o}}log(){return this.debug&&this.log(...arguments),!0}getSampleRate(){return this.sampleRate}getStatus(){return this.processor?this.recording?"recording":"paused":"ended"}async _event(e,t={},r=null){if(!(r=r||this.processor))throw Error("Can not send events without recording first");let s={event:e,id:this._lastEventId++,data:t};r.port.postMessage(s);let n=new Date().valueOf();for(;!this.eventReceipts[s.id];){if(new Date().valueOf()-n>this.eventTimeout)throw Error(`Timeout waiting for "${e}" event`);await new Promise(e=>setTimeout(()=>e(!0),1))}let i=this.eventReceipts[s.id];return delete this.eventReceipts[s.id],i}listenForDeviceChange(e){if(null===e&&this._deviceChangeCallback)navigator.mediaDevices.removeEventListener("devicechange",this._deviceChangeCallback),this._deviceChangeCallback=null;else if(null!==e){let t=0,r=[],s=e=>e.map(e=>e.deviceId).sort().join(","),n=async()=>{let n=++t,i=await this.listDevices();n===t&&s(r)!==s(i)&&(r=i,e(i.slice()))};navigator.mediaDevices.addEventListener("devicechange",n),n(),this._deviceChangeCallback=n}return!0}async requestPermission(){let e=await navigator.permissions.query({name:"microphone"});if("denied"===e.state)window.alert("You must grant microphone access to use this feature.");else if("prompt"===e.state)try{(await navigator.mediaDevices.getUserMedia({audio:!0})).getTracks().forEach(e=>e.stop())}catch(e){window.alert("You must grant microphone access to use this feature.")}return!0}async listDevices(){if(!navigator.mediaDevices||!("enumerateDevices"in navigator.mediaDevices))throw Error("Could not request user devices");await this.requestPermission();let e=(await navigator.mediaDevices.enumerateDevices()).filter(e=>"audioinput"===e.kind),t=e.findIndex(e=>"default"===e.deviceId),r=[];if(-1!==t){let s=e.splice(t,1)[0],n=e.findIndex(e=>e.groupId===s.groupId);-1!==n&&(s=e.splice(n,1)[0]),s.default=!0,r.push(s)}return r.concat(e)}async begin(e){if(this.processor)throw Error("Already connected: please call .end() to start a new session");if(!navigator.mediaDevices||!("getUserMedia"in navigator.mediaDevices))throw Error("Could not request user media");try{let t={audio:!0};e&&(t.audio={deviceId:{exact:e}}),this.stream=await navigator.mediaDevices.getUserMedia(t)}catch(e){throw Error("Could not start media stream")}let t=new AudioContext({sampleRate:this.sampleRate}),r=t.createMediaStreamSource(this.stream);try{await t.audioWorklet.addModule(this.scriptSrc)}catch(e){throw console.error(e),Error(`Could not add audioWorklet module: ${this.scriptSrc}`)}let n=new AudioWorkletNode(t,"audio_processor");n.port.onmessage=e=>{let{event:t,id:r,data:n}=e.data;if("receipt"===t)this.eventReceipts[r]=n;else if("chunk"===t)if(this._chunkProcessorSize){let e=this._chunkProcessorBuffer;this._chunkProcessorBuffer={raw:s.mergeBuffers(e.raw,n.raw),mono:s.mergeBuffers(e.mono,n.mono)},this._chunkProcessorBuffer.mono.byteLength>=this._chunkProcessorSize&&(this._chunkProcessor(this._chunkProcessorBuffer),this._chunkProcessorBuffer={raw:new ArrayBuffer(0),mono:new ArrayBuffer(0)})}else this._chunkProcessor(n)};let i=r.connect(n),a=t.createAnalyser();return a.fftSize=8192,a.smoothingTimeConstant=.1,i.connect(a),this.outputToSpeakers&&(console.warn("Warning: Output to speakers may affect sound quality,\nespecially due to system audio feedback preventative measures.\nuse only for debugging"),a.connect(t.destination)),this.source=r,this.node=i,this.analyser=a,this.processor=n,!0}getFrequencies(e="frequency",t=-100,r=-30){if(!this.processor)throw Error("Session ended: please call .begin() first");return h.getFrequencies(this.analyser,this.sampleRate,null,e,t,r)}async pause(){if(this.processor){if(!this.recording)throw Error("Already paused: please call .record() first")}else throw Error("Session ended: please call .begin() first");return this._chunkProcessorBuffer.raw.byteLength&&this._chunkProcessor(this._chunkProcessorBuffer),this.log("Pausing ..."),await this._event("stop"),this.recording=!1,!0}async record(e=()=>{},t=8192){if(this.processor){if(this.recording)throw Error("Already recording: please call .pause() first");else if("function"!=typeof e)throw Error("chunkProcessor must be a function")}else throw Error("Session ended: please call .begin() first");return this._chunkProcessor=e,this._chunkProcessorSize=t,this._chunkProcessorBuffer={raw:new ArrayBuffer(0),mono:new ArrayBuffer(0)},this.log("Recording ..."),await this._event("start"),this.recording=!0,!0}async clear(){if(!this.processor)throw Error("Session ended: please call .begin() first");return await this._event("clear"),!0}async read(){if(!this.processor)throw Error("Session ended: please call .begin() first");return this.log("Reading ..."),await this._event("read")}async save(e=!1){if(!this.processor)throw Error("Session ended: please call .begin() first");if(!e&&this.recording)throw Error("Currently recording: please call .pause() first, or call .save(true) to force");this.log("Exporting ...");let t=await this._event("export");return new s().pack(this.sampleRate,t.audio)}async end(){if(!this.processor)throw Error("Session ended: please call .begin() first");let e=this.processor;this.log("Stopping ..."),await this._event("stop"),this.recording=!1,this.stream.getTracks().forEach(e=>e.stop()),this.log("Exporting ...");let t=await this._event("export",{},e);return this.processor.disconnect(),this.source.disconnect(),this.node.disconnect(),this.analyser.disconnect(),this.stream=null,this.processor=null,this.source=null,this.node=null,new s().pack(this.sampleRate,t.audio)}async quit(){return this.listenForDeviceChange(null),this.processor&&await this.end(),!0}}globalThis.WavRecorder=g},52469:(e,t,r)=>{let s,n;r.d(t,{L:()=>j});var i=r(43903),a=r(37605),o=r(14232),l=r(90620),c=r(90050);function h(e,t){let r,s=()=>{let{currentTime:s}=t,n=(null===s?0:s.value)/100;r!==n&&e(n),r=n};return c.Gt.preUpdate(s,!0),()=>(0,c.WG)(s)}var u=r(89739),f=r(32549),d=r(30373);let p=new WeakMap,m=(e,t,r)=>(s,n)=>n&&n[0]?n[0][e+"Size"]:(0,f.x)(s)&&"getBBox"in s?s.getBBox()[t]:s[r],g=m("inline","width","offsetWidth"),y=m("block","height","offsetHeight");function w({target:e,borderBoxSize:t}){p.get(e)?.forEach(r=>{r(e,{get width(){return g(e,t)},get height(){return y(e,t)}})})}function k(e){e.forEach(w)}let v=new Set;var A=r(2589),S=r(70630);let b=()=>({current:0,offset:[],progress:0,scrollLength:0,targetOffset:0,targetLength:0,containerLength:0,velocity:0}),x={x:{length:"Width",position:"Left"},y:{length:"Height",position:"Top"}};function T(e,t,r,s){let n=r[t],{length:i,position:a}=x[t],o=n.current,l=r.time;n.current=e[`scroll${a}`],n.scrollLength=e[`scroll${i}`]-e[`client${i}`],n.offset.length=0,n.offset[0]=0,n.offset[1]=n.scrollLength,n.progress=(0,A.q)(0,n.scrollLength,n.current);let c=s-l;n.velocity=c>50?0:(0,S.f)(n.current-o,c)}var E=r(61574),B=r(64384),C=r(12679),R=r(7990);let _={start:0,center:.5,end:1};function L(e,t,r=0){let s=0;if(e in _&&(e=_[e]),"string"==typeof e){let t=parseFloat(e);e.endsWith("px")?s=t:e.endsWith("%")?e=t/100:e.endsWith("vw")?s=t/100*document.documentElement.clientWidth:e.endsWith("vh")?s=t/100*document.documentElement.clientHeight:e=t}return"number"==typeof e&&(s=t*e),r+s}let M=[0,0],P={All:[[0,0],[1,1]]},D={x:0,y:0},I=new WeakMap,O=new WeakMap,F=new WeakMap,W=e=>e===document.scrollingElement?window:e;function N(e,{container:t=document.scrollingElement,...r}={}){if(!t)return l.l;let i=F.get(t);i||(i=new Set,F.set(t,i));let a=function(e,t,r,s={}){return{measure:t=>{!function(e,t=e,r){if(r.x.targetOffset=0,r.y.targetOffset=0,t!==e){let s=t;for(;s&&s!==e;)r.x.targetOffset+=s.offsetLeft,r.y.targetOffset+=s.offsetTop,s=s.offsetParent}r.x.targetLength=t===e?t.scrollWidth:t.clientWidth,r.y.targetLength=t===e?t.scrollHeight:t.clientHeight,r.x.containerLength=e.clientWidth,r.y.containerLength=e.clientHeight}(e,s.target,r),T(e,"x",r,t),T(e,"y",r,t),r.time=t,(s.offset||s.target)&&function(e,t,r){let{offset:s=P.All}=r,{target:n=e,axis:i="y"}=r,a="y"===i?"height":"width",o=n!==e?function(e,t){let r={x:0,y:0},s=e;for(;s&&s!==t;)if((0,R.s)(s))r.x+=s.offsetLeft,r.y+=s.offsetTop,s=s.offsetParent;else if("svg"===s.tagName){let e=s.getBoundingClientRect(),t=(s=s.parentElement).getBoundingClientRect();r.x+=e.left-t.left,r.y+=e.top-t.top}else if(s instanceof SVGGraphicsElement){let{x:e,y:t}=s.getBBox();r.x+=e,r.y+=t;let n=null,i=s.parentNode;for(;!n;)"svg"===i.tagName&&(n=i),i=s.parentNode;s=n}else break;return r}(n,e):D,l=n===e?{width:e.scrollWidth,height:e.scrollHeight}:"getBBox"in n&&"svg"!==n.tagName?n.getBBox():{width:n.clientWidth,height:n.clientHeight},c={width:e.clientWidth,height:e.clientHeight};t[i].offset.length=0;let h=!t[i].interpolate,u=s.length;for(let e=0;e<u;e++){let r=function(e,t,r,s){let n=Array.isArray(e)?e:M,i=0;return"number"==typeof e?n=[e,e]:"string"==typeof e&&(n=(e=e.trim()).includes(" ")?e.split(" "):[e,_[e]?e:"0"]),(i=L(n[0],r,s))-L(n[1],t)}(s[e],c[a],l[a],o[i]);h||r===t[i].interpolatorOffsets[e]||(h=!0),t[i].offset[e]=r}h&&(t[i].interpolate=(0,E.G)(t[i].offset,(0,B.Z)(s),{clamp:!1}),t[i].interpolatorOffsets=[...t[i].offset]),t[i].progress=(0,C.q)(0,1,t[i].interpolate(t[i].current))}(e,r,s)},notify:()=>t(r)}}(t,e,{time:0,x:b(),y:b()},r);if(i.add(a),!I.has(t)){let e=()=>{for(let e of i)e.measure(c.uv.timestamp);c.Gt.preUpdate(r)},r=()=>{for(let e of i)e.notify()},a=()=>c.Gt.read(e);I.set(t,a);let o=W(t);window.addEventListener("resize",a,{passive:!0}),t!==document.documentElement&&O.set(t,"function"==typeof t?(v.add(t),n||(n=()=>{let e={get width(){return window.innerWidth},get height(){return window.innerHeight}};v.forEach(t=>t(e))},window.addEventListener("resize",n)),()=>{v.delete(t),v.size||"function"!=typeof n||(window.removeEventListener("resize",n),n=void 0)}):function(e,t){s||"undefined"!=typeof ResizeObserver&&(s=new ResizeObserver(k));let r=(0,d.K)(e);return r.forEach(e=>{let r=p.get(e);r||(r=new Set,p.set(e,r)),r.add(t),s?.observe(e)}),()=>{r.forEach(e=>{let r=p.get(e);r?.delete(t),r?.size||s?.unobserve(e)})}}(t,a)),o.addEventListener("scroll",a,{passive:!0}),a()}let o=I.get(t);return c.Gt.read(o,!1,!0),()=>{(0,c.WG)(o);let e=F.get(t);if(!e||(e.delete(a),e.size))return;let r=I.get(t);I.delete(t),r&&(W(t).removeEventListener("scroll",r),O.get(t)?.(),window.removeEventListener("resize",r))}}let q=new Map;function U({source:e,container:t,...r}){let{axis:s}=r;e&&(t=e);let n=q.get(t)??new Map;q.set(t,n);let i=r.target??"self",a=n.get(i)??{},o=s+(r.offset??[]).join(",");return a[o]||(a[o]=!r.target&&(0,u.J)()?new ScrollTimeline({source:t,axis:s}):function(e){let t={value:0},r=N(r=>{t.value=100*r[e.axis].progress},e);return{currentTime:t,cancel:r}}({container:t,...r})),a[o]}var V=r(91200),z=r(50181);let G=()=>({scrollX:(0,i.OQ)(0),scrollY:(0,i.OQ)(0),scrollXProgress:(0,i.OQ)(0),scrollYProgress:(0,i.OQ)(0)}),H=e=>!!e&&!e.current;function j({container:e,target:t,...r}={}){let s=(0,V.M)(G),n=(0,o.useRef)(null),i=(0,o.useRef)(!1),c=(0,o.useCallback)(()=>(n.current=function(e,{axis:t="y",container:r=document.scrollingElement,...s}={}){var n,i;if(!r)return l.l;let a={axis:t,container:r,...s};return"function"==typeof e?(n=e,i=a,2===n.length?N(e=>{n(e[i.axis].progress,e)},i):h(n,U(i))):function(e,t){let r=U(t);return e.attachTimeline({timeline:t.target?void 0:r,observe:e=>(e.pause(),h(t=>{e.time=e.iterationDuration*t},r))})}(e,a)}((e,{x:t,y:r})=>{s.scrollX.set(t.current),s.scrollXProgress.set(t.progress),s.scrollY.set(r.current),s.scrollYProgress.set(r.progress)},{...r,container:e?.current||void 0,target:t?.current||void 0}),()=>{n.current?.()}),[e,t,JSON.stringify(r.offset)]);return(0,z.E)(()=>{if(i.current=!1,!(H(e)||H(t)))return c();i.current=!0},[c]),(0,o.useEffect)(()=>i.current?((0,a.V)(!H(e),"Container ref is defined but not hydrated","use-scroll-ref"),(0,a.V)(!H(t),"Target ref is defined but not hydrated","use-scroll-ref"),c()):void 0,[c]),s}},61956:(e,t,r)=>{r.d(t,{x:()=>l});var s=r(37876),n=r(14232),i=r(39751),a=r(85003),o=r(91200);function l({children:e,isValidProp:t,...r}){t&&(0,a.D)(t),(r={...(0,n.useContext)(i.Q),...r}).isStatic=(0,o.M)(()=>r.isStatic);let l=(0,n.useMemo)(()=>r,[JSON.stringify(r.transition),r.transformPagePoint,r.reducedMotion]);return(0,s.jsx)(i.Q.Provider,{value:l,children:e})}},69035:(e,t,r)=>{r.d(t,{Ic:()=>p});var s=r(99742);let n="";"undefined"!=typeof navigator&&navigator.userAgent&&(n+=navigator.userAgent);let i={sdk:{name:"JavaScript",version:"4.29.0"}};void 0!==s&&(s.versions.node&&-1===n.indexOf("Node")&&(i.runtime_env={name:"Node",version:s.versions.node}),s.versions.bun&&-1===n.indexOf("Bun")&&(i.runtime_env={name:"Bun",version:s.versions.bun})),"undefined"!=typeof Deno&&s.versions.bun&&-1===n.indexOf("Deno")&&(i.runtime_env={name:"Deno",version:Deno.version.deno});let{WritableStream:a}="undefined"!=typeof window?window:"undefined"!=typeof global?global:globalThis,o=WebSocket??global?.WebSocket??window?.WebSocket??self?.WebSocket,l=(e,t)=>t?new o(e,t):new o(e),c={BadSampleRate:4e3,AuthFailed:4001,InsufficientFunds:4002,FreeTierUser:4003,NonexistentSessionId:4004,SessionExpired:4008,ClosedSession:4010,RateLimited:4029,UniqueSessionViolation:4030,SessionTimeout:4031,AudioTooShort:4032,AudioTooLong:4033,AudioTooSmallToTranscode:4034,BadJson:4100,BadSchema:4101,TooManyStreams:4102,Reconnected:4103,ReconnectAttemptsExhausted:1013,WordBoostParameterParsingFailed:4104};c.BadSampleRate,c.AuthFailed,c.InsufficientFunds,c.FreeTierUser,c.NonexistentSessionId,c.SessionExpired,c.ClosedSession,c.RateLimited,c.UniqueSessionViolation,c.SessionTimeout,c.AudioTooShort,c.AudioTooLong,c.AudioTooSmallToTranscode,c.BadJson,c.BadSchema,c.TooManyStreams,c.Reconnected,c.ReconnectAttemptsExhausted,c.WordBoostParameterParsingFailed;let h={BadSampleRate:4e3,AuthFailed:4001,InsufficientFunds:4002,FreeTierUser:4003,NonexistentSessionId:4004,SessionExpired:4008,ClosedSession:4010,RateLimited:4029,UniqueSessionViolation:4030,SessionTimeout:4031,AudioTooShort:4032,AudioTooLong:4033,AudioTooSmallToTranscode:4034,BadSchema:4101,TooManyStreams:4102,Reconnected:4103},u={[h.BadSampleRate]:"Sample rate must be a positive integer",[h.AuthFailed]:"Not Authorized",[h.InsufficientFunds]:"Insufficient funds",[h.FreeTierUser]:"This feature is paid-only and requires you to add a credit card. Please visit https://app.assemblyai.com/ to add a credit card to your account.",[h.NonexistentSessionId]:"Session ID does not exist",[h.SessionExpired]:"Session has expired",[h.ClosedSession]:"Session is closed",[h.RateLimited]:"Rate limited",[h.UniqueSessionViolation]:"Unique session violation",[h.SessionTimeout]:"Session Timeout",[h.AudioTooShort]:"Audio too short",[h.AudioTooLong]:"Audio too long",[h.AudioTooSmallToTranscode]:"Audio too small to transcode",[h.BadSchema]:"Bad schema",[h.TooManyStreams]:"Too many streams",[h.Reconnected]:"This session has been reconnected. This WebSocket is no longer valid."};class f extends Error{}let d='{"type":"Terminate"}';class p{constructor(e){if(this.listeners={},this.params={...e,websocketBaseUrl:e.websocketBaseUrl||"wss://streaming.assemblyai.com/v3/ws"},"token"in e&&e.token&&(this.token=e.token),"apiKey"in e&&e.apiKey&&(this.apiKey=e.apiKey),!(this.token||this.apiKey))throw Error("API key or temporary token is required.")}connectionUrl(){let e=new URL(this.params.websocketBaseUrl??"");if("wss:"!==e.protocol)throw Error("Invalid protocol, must be wss");let t=new URLSearchParams;return this.token&&t.set("token",this.token),t.set("sample_rate",this.params.sampleRate.toString()),this.params.endOfTurnConfidenceThreshold&&t.set("end_of_turn_confidence_threshold",this.params.endOfTurnConfidenceThreshold.toString()),this.params.minTurnSilence?t.set("min_turn_silence",this.params.minTurnSilence.toString()):this.params.minEndOfTurnSilenceWhenConfident&&(console.warn("[Deprecation Warning] `minEndOfTurnSilenceWhenConfident` is deprecated and will be removed in a future release. Please use `minTurnSilence` instead."),t.set("min_end_of_turn_silence_when_confident",this.params.minEndOfTurnSilenceWhenConfident.toString())),this.params.maxTurnSilence&&t.set("max_turn_silence",this.params.maxTurnSilence.toString()),void 0!==this.params.vadThreshold&&t.set("vad_threshold",this.params.vadThreshold.toString()),this.params.formatTurns&&t.set("format_turns",this.params.formatTurns.toString()),this.params.encoding&&t.set("encoding",this.params.encoding.toString()),this.params.keytermsPrompt?t.set("keyterms_prompt",JSON.stringify(this.params.keytermsPrompt)):this.params.keyterms&&(console.warn("[Deprecation Warning] `keyterms` is deprecated and will be removed in a future release. Please use `keytermsPrompt` instead."),t.set("keyterms_prompt",JSON.stringify(this.params.keyterms))),this.params.prompt&&t.set("prompt",this.params.prompt),this.params.filterProfanity&&t.set("filter_profanity",this.params.filterProfanity.toString()),"u3-pro"===this.params.speechModel&&console.warn("[Deprecation Warning] The speech model `u3-pro` is deprecated and will be removed in a future release. Please use `u3-rt-pro` instead."),t.set("speech_model",this.params.speechModel.toString()),void 0!==this.params.languageDetection&&t.set("language_detection",this.params.languageDetection.toString()),this.params.domain&&t.set("domain",this.params.domain),void 0!==this.params.inactivityTimeout&&t.set("inactivity_timeout",this.params.inactivityTimeout.toString()),void 0!==this.params.speakerLabels&&t.set("speaker_labels",this.params.speakerLabels.toString()),void 0!==this.params.maxSpeakers&&t.set("max_speakers",this.params.maxSpeakers.toString()),void 0!==this.params.llmGateway&&t.set("llm_gateway",JSON.stringify(this.params.llmGateway)),e.search=t.toString(),e}on(e,t){this.listeners[e]=t}connect(){return new Promise(e=>{if(this.socket)throw Error("Already connected");let t=this.connectionUrl();this.token?this.socket=l(t.toString()):(console.warn(`API key authentication is not supported for the StreamingTranscriber in browser environment. Use temporary token authentication instead.
Learn more at https://github.com/AssemblyAI/assemblyai-node-sdk/blob/main/docs/compat.md#browser-compatibility.`),this.socket=l(t.toString(),{headers:{Authorization:this.apiKey}})),this.socket.binaryType="arraybuffer",this.socket.onopen=()=>{},this.socket.onclose=({code:e,reason:t})=>{!t&&e in u&&(t=u[e]),this.listeners.close?.(e,t)},this.socket.onerror=e=>{e.error?this.listeners.error?.(e.error):this.listeners.error?.(Error(e.message))},this.socket.onmessage=({data:t})=>{let r=JSON.parse(t.toString());if("error"in r)return void this.listeners.error?.(new f(r.error));switch(r.type){case"Begin":e(r),this.listeners.open?.(r);break;case"Turn":this.listeners.turn?.(r);break;case"SpeechStarted":this.listeners.speechStarted?.(r);break;case"LLMGatewayResponse":this.listeners.llmGatewayResponse?.(r);break;case"Termination":this.sessionTerminatedResolve?.()}}})}stream(){return new a({write:e=>{this.sendAudio(e)}})}sendAudio(e){this.send(e)}updateConfiguration(e){let t={type:"UpdateConfiguration",...e};this.send(JSON.stringify(t))}forceEndpoint(){this.send(JSON.stringify({type:"ForceEndpoint"}))}send(e){if(!this.socket||this.socket.readyState!==this.socket.OPEN)throw Error("Socket is not open for communication");this.socket.send(e)}async close(e=!0){if(this.socket){if(this.socket.readyState===this.socket.OPEN)if(e){let e=new Promise(e=>{this.sessionTerminatedResolve=e});this.socket.send(d),await e}else this.socket.send(d);this.socket?.removeAllListeners&&this.socket.removeAllListeners(),this.socket.close()}this.listeners={},this.socket=void 0}}},70713:(e,t,r)=>{r.d(t,{A:()=>s});let s=(0,r(17963).A)("Table",[["path",{d:"M12 3v18",key:"108xh3"}],["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M3 9h18",key:"1pudct"}],["path",{d:"M3 15h18",key:"5xshup"}]])},70948:(e,t,r)=>{r.d(t,{A:()=>s});let s=(0,r(17963).A)("Image",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2",key:"1m3agn"}],["circle",{cx:"9",cy:"9",r:"2",key:"af1f0g"}],["path",{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21",key:"1xmnt7"}]])},73262:(e,t,r)=>{r.d(t,{A:()=>s});let s=(0,r(17963).A)("Code",[["polyline",{points:"16 18 22 12 16 6",key:"z7tu5w"}],["polyline",{points:"8 6 2 12 8 18",key:"1eg1df"}]])},74503:(e,t,r)=>{r.d(t,{A:()=>s});let s=(0,r(17963).A)("Archive",[["rect",{width:"20",height:"5",x:"2",y:"3",rx:"1",key:"1wp1u1"}],["path",{d:"M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8",key:"1s80jp"}],["path",{d:"M10 12h4",key:"a56b0p"}]])},76965:(e,t,r)=>{r.d(t,{A:()=>s});let s=(0,r(17963).A)("File",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}]])},81029:(e,t,r)=>{r.d(t,{L:()=>n});var s=r(14232);function n(e,t,r){(0,s.useInsertionEffect)(()=>e.on(t,r),[e,t,r])}}}]);