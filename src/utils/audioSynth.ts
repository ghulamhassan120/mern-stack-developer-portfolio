class AmbientSynthManager {
  private ctx: AudioContext | null = null;
  private isPlaying: boolean = false;
  private oscillators: OscillatorNode[] = [];
  private gainNode: GainNode | null = null;
  private filterNode: BiquadFilterNode | null = null;
  private intervalId: number | null = null;

  private frequencies = [220, 277.18, 329.63, 440, 554.37, 659.25]; // A minor chord notes (A, C#, E)

  public toggle(): boolean {
    if (this.isPlaying) {
      this.stop();
      return false;
    } else {
      this.start();
      return true;
    }
  }

  public start() {
    try {
      if (!this.ctx) {
        const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
        this.ctx = new AudioContextClass();
      }

      if (this.ctx.state === 'suspended') {
        this.ctx.resume();
      }

      this.gainNode = this.ctx.createGain();
      this.gainNode.gain.setValueAtTime(0.05, this.ctx.currentTime);

      this.filterNode = this.ctx.createBiquadFilter();
      this.filterNode.type = 'lowpass';
      this.filterNode.frequency.setValueAtTime(600, this.ctx.currentTime);

      this.gainNode.connect(this.filterNode);
      this.filterNode.connect(this.ctx.destination);

      this.isPlaying = true;
      this.playNote();

      // Play soft ambient pads every 4 seconds
      this.intervalId = window.setInterval(() => {
        if (this.isPlaying) {
          this.playNote();
        }
      }, 3500);
    } catch (e) {
      console.error('Audio synth error:', e);
      this.isPlaying = false;
    }
  }

  private playNote() {
    if (!this.ctx || !this.gainNode || !this.isPlaying) return;

    const freq1 = this.frequencies[Math.floor(Math.random() * this.frequencies.length)];
    const freq2 = freq1 * 1.5; // Perfect fifth

    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();

    osc1.type = 'sine';
    osc2.type = 'triangle';

    osc1.frequency.setValueAtTime(freq1, this.ctx.currentTime);
    osc2.frequency.setValueAtTime(freq2, this.ctx.currentTime);

    const noteGain = this.ctx.createGain();
    noteGain.gain.setValueAtTime(0, this.ctx.currentTime);
    noteGain.gain.linearRampToValueAtTime(0.04, this.ctx.currentTime + 1.5);
    noteGain.gain.linearRampToValueAtTime(0, this.ctx.currentTime + 3.2);

    osc1.connect(noteGain);
    osc2.connect(noteGain);
    noteGain.connect(this.gainNode);

    osc1.start();
    osc2.start();

    osc1.stop(this.ctx.currentTime + 3.3);
    osc2.stop(this.ctx.currentTime + 3.3);
  }

  public stop() {
    this.isPlaying = false;
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    if (this.gainNode && this.ctx) {
      this.gainNode.gain.linearRampToValueAtTime(0, this.ctx.currentTime + 0.3);
    }
  }

  public getStatus(): boolean {
    return this.isPlaying;
  }
}

export const synthManager = new AmbientSynthManager();
