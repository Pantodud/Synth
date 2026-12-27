async function __qbjs_run() {
/* global constants: */ const SW  =    1280; const SH  =    720; const PAD_COUNT  =    12; 
/* shared variables: */ var Pads = QB.initArray([0], {label:'',role:'',freq:0,wave:'',kind:'',x:0,y:0,w:0,h:0,flash:0}); var OctaveShift = 0; var MasterGain = 0; var AudioReady = 0; var LastStatus = ''; 
/* static method variables: */ 
async function main() {
QB.start(); QB.setTypeMap({ GXPOSITION:[{ name: 'x', type: 'LONG' }, { name: 'y', type: 'LONG' }], GXDEVICEINPUT:[{ name: 'deviceId', type: 'INTEGER' }, { name: 'deviceType', type: 'INTEGER' }, { name: 'inputType', type: 'INTEGER' }, { name: 'inputId', type: 'INTEGER' }, { name: 'inputValue', type: 'INTEGER' }], FETCHRESPONSE:[{ name: 'ok', type: 'INTEGER' }, { name: 'status', type: 'INTEGER' }, { name: 'statusText', type: 'STRING' }, { name: 'text', type: 'STRING' }], PADTYPE:[{ name: 'label', type: 'STRING' }, { name: 'role', type: 'STRING' }, { name: 'freq', type: 'SINGLE' }, { name: 'wave', type: 'STRING' }, { name: 'kind', type: 'STRING' }, { name: 'x', type: 'INTEGER' }, { name: 'y', type: 'INTEGER' }, { name: 'w', type: 'INTEGER' }, { name: 'h', type: 'INTEGER' }, { name: 'flash', type: 'SINGLE' }]});
    await GX.registerGameEvents(function(e){});
    QB.sub_Screen(0);

/* implicit variables: */ 
   QB.resizeArray(Pads, [{l: 1,u: PAD_COUNT}], {label:'',role:'',freq:0,wave:'',kind:'',x:0,y:0,w:0,h:0,flash:0}, false);  /* PADTYPE */ 
   OctaveShift = 0;  /* INTEGER */ 
   MasterGain = 0;  /* SINGLE */ 
   AudioReady = 0;  /* INTEGER */ 
   LastStatus = '';  /* STRING */ 
   OctaveShift = Math.round(  0 );
   MasterGain =  0.35;
   AudioReady = Math.round(  0 );
   LastStatus = "Tap any pad or ARM AUDIO for iOS/Android";
   QB.sub_Screen( (QB.func__NewImage(  SW,    SH,    32)));
   QB.sub__Title( "Dual-Thumb Synth (QB64-PE / QBJS)");
   await sub_InitPads();
   await sub_InitWebAudio();
   var ___v7641413 = 0; ___l0: do { if (QB.halted()) { return; }___v7641413++;   if (___v7641413 % 100 == 0) { await QB.autoLimit(); }
      await sub_PollInput();
      await sub_DecayFlashes();
      await sub_RenderUI();
      QB.sub__Display();
      await QB.sub__Limit(  60);
   } while ((1));
/* implicit variables: */ 
QB.end();
} await main();

async function sub_InitPads() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var i = 0;  /* INTEGER */ 
   var col = 0;  /* INTEGER */ var row = 0;  /* INTEGER */ 
   var leftX = 0;  /* INTEGER */ var rightX = 0;  /* INTEGER */ var topY = 0;  /* INTEGER */ 
   var padW = 0;  /* INTEGER */ var padH = 0;  /* INTEGER */ var gap = 0;  /* INTEGER */ 
   padW = Math.round(  168 );
   padH = Math.round(  156 );
   gap = Math.round(  18 );
   leftX = Math.round(  36 );
   rightX = Math.round(  SW - ( 3 *  padW +  2 *  gap)  -  36 );
   topY = Math.round(  140 );
   QB.arrayValue(Pads, [ 1]).value .label = "KICK";
   QB.arrayValue(Pads, [ 1]).value .role = "L-THB";
   QB.arrayValue(Pads, [ 1]).value .freq =  130;
   QB.arrayValue(Pads, [ 1]).value .wave = "sine";
   QB.arrayValue(Pads, [ 1]).value .kind = "kick";
   QB.arrayValue(Pads, [ 2]).value .label = "SUB";
   QB.arrayValue(Pads, [ 2]).value .role = "L-THB";
   QB.arrayValue(Pads, [ 2]).value .freq =  55;
   QB.arrayValue(Pads, [ 2]).value .wave = "sine";
   QB.arrayValue(Pads, [ 2]).value .kind = "tone";
   QB.arrayValue(Pads, [ 3]).value .label = "BASS A";
   QB.arrayValue(Pads, [ 3]).value .role = "L-THB";
   QB.arrayValue(Pads, [ 3]).value .freq =  110;
   QB.arrayValue(Pads, [ 3]).value .wave = "triangle";
   QB.arrayValue(Pads, [ 3]).value .kind = "tone";
   QB.arrayValue(Pads, [ 4]).value .label = "BASS C";
   QB.arrayValue(Pads, [ 4]).value .role = "L-THB";
   QB.arrayValue(Pads, [ 4]).value .freq =  130.81;
   QB.arrayValue(Pads, [ 4]).value .wave = "sawtooth";
   QB.arrayValue(Pads, [ 4]).value .kind = "tone";
   QB.arrayValue(Pads, [ 5]).value .label = "CHORD";
   QB.arrayValue(Pads, [ 5]).value .role = "L-THB";
   QB.arrayValue(Pads, [ 5]).value .freq =  220;
   QB.arrayValue(Pads, [ 5]).value .wave = "triangle";
   QB.arrayValue(Pads, [ 5]).value .kind = "chord";
   QB.arrayValue(Pads, [ 6]).value .label = "BOOM";
   QB.arrayValue(Pads, [ 6]).value .role = "L-THB";
   QB.arrayValue(Pads, [ 6]).value .freq =  82;
   QB.arrayValue(Pads, [ 6]).value .wave = "sine";
   QB.arrayValue(Pads, [ 6]).value .kind = "kick";
   QB.arrayValue(Pads, [ 7]).value .label = "HAT";
   QB.arrayValue(Pads, [ 7]).value .role = "R-THB";
   QB.arrayValue(Pads, [ 7]).value .freq =  8000;
   QB.arrayValue(Pads, [ 7]).value .wave = "square";
   QB.arrayValue(Pads, [ 7]).value .kind = "noise";
   QB.arrayValue(Pads, [ 8]).value .label = "SNARE";
   QB.arrayValue(Pads, [ 8]).value .role = "R-THB";
   QB.arrayValue(Pads, [ 8]).value .freq =  1800;
   QB.arrayValue(Pads, [ 8]).value .wave = "triangle";
   QB.arrayValue(Pads, [ 8]).value .kind = "noise";
   QB.arrayValue(Pads, [ 9]).value .label = "LEAD E";
   QB.arrayValue(Pads, [ 9]).value .role = "R-THB";
   QB.arrayValue(Pads, [ 9]).value .freq =  329.63;
   QB.arrayValue(Pads, [ 9]).value .wave = "sawtooth";
   QB.arrayValue(Pads, [ 9]).value .kind = "tone";
   QB.arrayValue(Pads, [ 10]).value .label = "LEAD G";
   QB.arrayValue(Pads, [ 10]).value .role = "R-THB";
   QB.arrayValue(Pads, [ 10]).value .freq =  392.0;
   QB.arrayValue(Pads, [ 10]).value .wave = "square";
   QB.arrayValue(Pads, [ 10]).value .kind = "tone";
   QB.arrayValue(Pads, [ 11]).value .label = "ARP A";
   QB.arrayValue(Pads, [ 11]).value .role = "R-THB";
   QB.arrayValue(Pads, [ 11]).value .freq =  440.0;
   QB.arrayValue(Pads, [ 11]).value .wave = "triangle";
   QB.arrayValue(Pads, [ 11]).value .kind = "arp";
   QB.arrayValue(Pads, [ 12]).value .label = "ZAP";
   QB.arrayValue(Pads, [ 12]).value .role = "R-THB";
   QB.arrayValue(Pads, [ 12]).value .freq =  920;
   QB.arrayValue(Pads, [ 12]).value .wave = "sawtooth";
   QB.arrayValue(Pads, [ 12]).value .kind = "zap";
   var ___v1068624 = 0; ___l3576428: for ( i=  1; (1 > 0) ? ( i <=  PAD_COUNT) : ( i >=  PAD_COUNT);  i+=1) { if (QB.halted()) { return; } ___v1068624++;   if (___v1068624 % 100 == 0) { await QB.autoLimit(); }
      if ( i <=  6) {
         row = Math.round(  QB.func_Fix(QB.func_Cint(( i -  1)  ) / QB.func_Cint(   3)) );
         col = Math.round( ( i -  1)  %  3 );
         QB.arrayValue(Pads, [ i]).value .x = Math.round(  leftX +  col * ( padW +  gap) );
      } else {
         row = Math.round(  QB.func_Fix(QB.func_Cint(( i -  7)  ) / QB.func_Cint(   3)) );
         col = Math.round( ( i -  7)  %  3 );
         QB.arrayValue(Pads, [ i]).value .x = Math.round(  rightX +  col * ( padW +  gap) );
      }
      QB.arrayValue(Pads, [ i]).value .y = Math.round(  topY +  row * ( padH +  gap) );
      QB.arrayValue(Pads, [ i]).value .w = Math.round(  padW );
      QB.arrayValue(Pads, [ i]).value .h = Math.round(  padH );
      QB.arrayValue(Pads, [ i]).value .flash =  0;
   } 
}
async function sub_InitWebAudio() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   //-------- BEGIN JS native code block --------
        if (!window.__thumbSynth) {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            window.__thumbSynth = { ctx: AudioCtx ? new AudioCtx() : null };
        }
//-------- END JS native code block --------
}
async function sub_UnlockAudio() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   //-------- BEGIN JS native code block --------
        const s = window.__thumbSynth;
        if (s && s.ctx && s.ctx.state === "suspended") {
            s.ctx.resume();
        }
//-------- END JS native code block --------
   AudioReady = Math.round(  1 );
   LastStatus = "Audio armed (landscape dual-thumb ready)";
}
async function sub_TriggerPad(idx/*INTEGER*/) {
if (QB.halted()) { return; }; idx = Math.round(idx); 
/* implicit variables: */ 
   var mult = 0;  /* SINGLE */ 
   var f = 0;  /* SINGLE */ 
   var wv = '';  /* STRING */ 
   var kd = '';  /* STRING */ 
   if ( idx < 1 |  idx > PAD_COUNT) {
      return;
   }
   await sub_UnlockAudio();
   mult =  2 **   OctaveShift;
   f = QB.arrayValue(Pads, [ idx]).value .freq *  mult;
   wv = QB.arrayValue(Pads, [ idx]).value .wave;
   kd = QB.arrayValue(Pads, [ idx]).value .kind;
   QB.arrayValue(Pads, [ idx]).value .flash =  1.0;
   LastStatus = "Pad "  + QB.arrayValue(Pads, [ idx]).value .label + " ("  + (QB.func_LTrim( (QB.func_Str( (QB.func_Cint(  f))))))  + " Hz)";
   //-------- BEGIN JS native code block --------
        const s = window.__thumbSynth;
        if (s && s.ctx) {
            const ctx = s.ctx;
            const now = ctx.currentTime;
            const master = ctx.createGain();
            master.gain.setValueAtTime(MasterGain, now);
            master.connect(ctx.destination);
            if (kd === "noise") {
                const dur = (wv === "square") ? 0.06 : 0.16;
                const buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * dur), ctx.sampleRate);
                const data = buf.getChannelData(0);
                for (let n = 0; n < data.length; n++) data[n] = (Math.random() * 2 - 1);
                const src = ctx.createBufferSource();
                src.buffer = buf;
                const filter = ctx.createBiquadFilter();
                filter.type = (wv === "square") ? "highpass" : "bandpass";
                filter.frequency.setValueAtTime(f, now);
                const g = ctx.createGain();
                g.gain.setValueAtTime(0.7, now);
                g.gain.exponentialRampToValueAtTime(0.001, now + dur);
                src.connect(filter); filter.connect(g); g.connect(master);
                src.start(now); src.stop(now + dur);
            } else if (kd === "kick") {
                const osc = ctx.createOscillator();
                const g = ctx.createGain();
                osc.type = "sine";
                osc.frequency.setValueAtTime(f, now);
                osc.frequency.exponentialRampToValueAtTime(36, now + 0.22);
                g.gain.setValueAtTime(0.95, now);
                g.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
                osc.connect(g); g.connect(master);
                osc.start(now); osc.stop(now + 0.25);
            } else if (kd === "zap") {
                const osc = ctx.createOscillator();
                const g = ctx.createGain();
                osc.type = wv;
                osc.frequency.setValueAtTime(f, now);
                osc.frequency.exponentialRampToValueAtTime(110, now + 0.18);
                g.gain.setValueAtTime(0.55, now);
                g.gain.exponentialRampToValueAtTime(0.001, now + 0.19);
                osc.connect(g); g.connect(master);
                osc.start(now); osc.stop(now + 0.2);
            } else if (kd === "chord") {
                const ratios = [1, 1.2, 1.5];
                for (const r of ratios) {
                    const osc = ctx.createOscillator();
                    const g = ctx.createGain();
                    osc.type = wv;
                    osc.frequency.setValueAtTime(f * r, now);
                    g.gain.setValueAtTime(0.28, now);
                    g.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
                    osc.connect(g); g.connect(master);
                    osc.start(now); osc.stop(now + 0.46);
                }
            } else {
                const osc = ctx.createOscillator();
                const g = ctx.createGain();
                osc.type = wv;
                osc.frequency.setValueAtTime(f, now);
                const dur = (kd === "arp") ? 0.14 : 0.28;
                g.gain.setValueAtTime(0.55, now);
                g.gain.exponentialRampToValueAtTime(0.001, now + dur);
                osc.connect(g); g.connect(master);
                osc.start(now); osc.stop(now + dur + 0.02);
            }
        }
//-------- END JS native code block --------
   //-------- BEGIN JS native code block --------
        SOUND f, 2
//-------- END JS native code block --------
}
async function sub_PollInput() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var mx = 0;  /* INTEGER */ var my = 0;  /* INTEGER */ var clicked = 0;  /* INTEGER */ 
   var i = 0;  /* INTEGER */ 
   var k = '';  /* STRING */ 
   clicked = Math.round(  0 );
   var ___v480418 = 0; ___l7075312: while (QB.func__MouseInput()) { if (QB.halted()) { return; }___v480418++;   if (___v480418 % 100 == 0) { await QB.autoLimit(); }
      mx = Math.round( QB.func__MouseX() );
      my = Math.round( QB.func__MouseY() );
      if ((QB.func__MouseButton(  1)) ) {
         clicked = Math.round(  1 );
      }
   }
   if ( clicked) {
      if ( mx >=  515 &  mx <=  625 &  my >=  26 &  my <=  86) {
         if ( OctaveShift > -  2) {
            OctaveShift = Math.round(  OctaveShift -  1 );
         }
         await QB.sub__Delay(  0.15);
         return;
      }
      if ( mx >=  655 &  mx <=  765 &  my >=  26 &  my <=  86) {
         if ( OctaveShift < 2) {
            OctaveShift = Math.round(  OctaveShift +  1 );
         }
         await QB.sub__Delay(  0.15);
         return;
      }
      if ( mx >=  795 &  mx <=  935 &  my >=  26 &  my <=  86) {
         MasterGain =  MasterGain +  0.15;
         if ( MasterGain > 0.9) {
            MasterGain =  0.2;
         }
         await QB.sub__Delay(  0.15);
         return;
      }
      var ___v7288614 = 0; ___l5364588: for ( i=  1; (1 > 0) ? ( i <=  PAD_COUNT) : ( i >=  PAD_COUNT);  i+=1) { if (QB.halted()) { return; } ___v7288614++;   if (___v7288614 % 100 == 0) { await QB.autoLimit(); }
         if ( mx >= QB.arrayValue(Pads, [ i]).value .x &  mx <= QB.arrayValue(Pads, [ i]).value .x + QB.arrayValue(Pads, [ i]).value .w &  my >= QB.arrayValue(Pads, [ i]).value .y &  my <= QB.arrayValue(Pads, [ i]).value .y + QB.arrayValue(Pads, [ i]).value .h) {
            await sub_TriggerPad(  i);
            await QB.sub__Delay(  0.08);
            break ___l5364588;
         }
      } 
   }
   k = (QB.func_UCase( QB.func_InKey()));
   ___v2480838: { var ___v6161923 =  k; 
      if (___v6161923 == "Q") {___v4082566: { 
      await sub_TriggerPad(  1);
      } } else if (___v6161923 == "W") {___v9476965: { 
      await sub_TriggerPad(  2);
      } } else if (___v6161923 == "E") {___v7070014: { 
      await sub_TriggerPad(  3);
      } } else if (___v6161923 == "A") {___v9837131: { 
      await sub_TriggerPad(  4);
      } } else if (___v6161923 == "S") {___v4271988: { 
      await sub_TriggerPad(  5);
      } } else if (___v6161923 == "D") {___v4633799: { 
      await sub_TriggerPad(  6);
      } } else if (___v6161923 == "U") {___v6924219: { 
      await sub_TriggerPad(  7);
      } } else if (___v6161923 == "I") {___v6800396: { 
      await sub_TriggerPad(  8);
      } } else if (___v6161923 == "O") {___v6304556: { 
      await sub_TriggerPad(  9);
      } } else if (___v6161923 == "J") {___v2269004: { 
      await sub_TriggerPad(  10);
      } } else if (___v6161923 == "K") {___v5319874: { 
      await sub_TriggerPad(  11);
      } } else if (___v6161923 == "L") {___v209622: { 
      await sub_TriggerPad(  12);
      } } else if (___v6161923 == "-") {___v2788304: { 
      if ( OctaveShift > -  2) {
         OctaveShift = Math.round(  OctaveShift -  1 );
      }
      } } else if (___v6161923 == "=") {___v5183483: { 
      if ( OctaveShift < 2) {
         OctaveShift = Math.round(  OctaveShift +  1 );
      }
    }  } } 
}
async function sub_DecayFlashes() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var i = 0;  /* INTEGER */ 
   var ___v6522939 = 0; ___l1979270: for ( i=  1; (1 > 0) ? ( i <=  PAD_COUNT) : ( i >=  PAD_COUNT);  i+=1) { if (QB.halted()) { return; } ___v6522939++;   if (___v6522939 % 100 == 0) { await QB.autoLimit(); }
      QB.arrayValue(Pads, [ i]).value .flash = QB.arrayValue(Pads, [ i]).value .flash -  0.06;
      if (QB.arrayValue(Pads, [ i]).value .flash < 0) {
         QB.arrayValue(Pads, [ i]).value .flash =  0;
      }
   } 
}
async function sub_RenderUI() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var i = 0;  /* INTEGER */ 
   var glow = 0;  /* INTEGER */ 
   var bg = 0;  /* _UNSIGNED LONG */ var borderCol = 0;  /* _UNSIGNED LONG */ 
   QB.sub_Color( (QB.func__RGB32(  235,    242,    255)));
   QB.sub__PrintString( 36 ,   36,   "DUAL-THUMB SYNTH (LANDSCAPE)");
   QB.sub__PrintString( 36 ,   66,    LastStatus);
   await sub_DrawButton(  515,    26,    110,    60,   "OCT -" ,   (QB.func__RGB32(  45,    58,    86)));
   await sub_DrawButton(  655,    26,    110,    60,   "OCT +" ,   (QB.func__RGB32(  45,    58,    86)));
   await sub_DrawButton(  795,    26,    140,    60,   "VOL "  + (QB.func_LTrim( (QB.func_Str( (QB.func_Cint(  MasterGain *  100))))))  + "%" ,   (QB.func__RGB32(  45,    86,    72)));
   QB.sub_Line(false,  640 ,   120, false,  640 ,   680,   (QB.func__RGB32(  42,    52,    74)), undefined, undefined);
   QB.sub__PrintString( 36 ,   114,   "LEFT THUMB: RHYTHM / SUB");
   QB.sub__PrintString( SW -  250 ,   114,   "RIGHT THUMB: LEAD / FX");
   var ___v2750404 = 0; ___l7473842: for ( i=  1; (1 > 0) ? ( i <=  PAD_COUNT) : ( i >=  PAD_COUNT);  i+=1) { if (QB.halted()) { return; } ___v2750404++;   if (___v2750404 % 100 == 0) { await QB.autoLimit(); }
      glow = Math.round( (QB.func_Cint( QB.arrayValue(Pads, [ i]).value .flash *  140)) );
      if ( i <=  6) {
         bg = Math.round( (QB.func__RGB32(  28 +   QB.func_Fix(QB.func_Cint(glow ) / QB.func_Cint(   2)),    52 +  glow,    92 +   QB.func_Fix(QB.func_Cint(glow ) / QB.func_Cint(   2)))) );
         borderCol = Math.round( (QB.func__RGB32(  90,    165,    255)) );
      } else {
         bg = Math.round( (QB.func__RGB32(  92 +   QB.func_Fix(QB.func_Cint(glow ) / QB.func_Cint(   2)),    42 +   QB.func_Fix(QB.func_Cint(glow ) / QB.func_Cint(   2)),    68 +  glow)) );
         borderCol = Math.round( (QB.func__RGB32(  255,    125,    175)) );
      }
      QB.sub_Line(false, QB.arrayValue(Pads, [ i]).value .x ,  QB.arrayValue(Pads, [ i]).value .y, false, QB.arrayValue(Pads, [ i]).value .x + QB.arrayValue(Pads, [ i]).value .w ,  QB.arrayValue(Pads, [ i]).value .y + QB.arrayValue(Pads, [ i]).value .h,    bg, 'BF', undefined);
      QB.sub_Line(false, QB.arrayValue(Pads, [ i]).value .x ,  QB.arrayValue(Pads, [ i]).value .y, false, QB.arrayValue(Pads, [ i]).value .x + QB.arrayValue(Pads, [ i]).value .w ,  QB.arrayValue(Pads, [ i]).value .y + QB.arrayValue(Pads, [ i]).value .h,    borderCol, 'B', undefined);
      QB.sub_Color( (QB.func__RGB32(  248,    250,    255)));
      QB.sub__PrintString(QB.arrayValue(Pads, [ i]).value .x +  18 ,  QB.arrayValue(Pads, [ i]).value .y +  22,   QB.arrayValue(Pads, [ i]).value .role);
      QB.sub__PrintString(QB.arrayValue(Pads, [ i]).value .x +  18 ,  QB.arrayValue(Pads, [ i]).value .y +  68,   QB.arrayValue(Pads, [ i]).value .label);
      QB.sub__PrintString(QB.arrayValue(Pads, [ i]).value .x +  18 ,  QB.arrayValue(Pads, [ i]).value .y +  114,   (QB.func_UCase( QB.arrayValue(Pads, [ i]).value .wave)));
   } 
   QB.sub_Color( (QB.func__RGB32(  150,    165,    195)));
   QB.sub__PrintString( 36 ,   692,   "Keys: Q W E A S D (Left)  |  U I O J K L (Right)  |  - / = (Octave)");
}
async function sub_DrawButton(x/*INTEGER*/,y/*INTEGER*/,w/*INTEGER*/,h/*INTEGER*/,txt/*STRING*/,col/*_UNSIGNED LONG*/) {
if (QB.halted()) { return; }; x = Math.round(x); y = Math.round(y); w = Math.round(w); h = Math.round(h); col = Math.round(col); 
/* implicit variables: */ 
   QB.sub_Line(false,  x ,   y, false,  x +  w ,   y +  h,    col, 'BF', undefined);
   QB.sub_Line(false,  x ,   y, false,  x +  w ,   y +  h,   (QB.func__RGB32(  190,    210,    240)) , 'B', undefined);
   QB.sub_Color( (QB.func__RGB32(  255,    255,    255)));
   QB.sub__PrintString( x +  16 ,   y +  20,    txt);
}

}