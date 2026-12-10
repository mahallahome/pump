// supabase/functions/coach/holdback.ts
// The model ends some answers with a server note: [حفظ: العضو عنده إصابة في كتفه اليمين]
// That note is for the database, not for the member, and it can arrive split across
// stream chunks. This filter holds back any text from "[" until it knows whether it is
// that note, so the tag never flashes on the phone.

export class Holdback {
  private pend = '';
  private caught: string[] = [];

  /** feed a stream chunk, get back the text that is safe to show now */
  push(chunk: string): string {
    this.pend += chunk || '';
    return this.drain(false);
  }

  /** end of stream: release whatever is left (an unfinished note is shown as typed) */
  end(): string {
    // a note sitting on its own last line leaves a blank line behind; drop it
    return this.drain(true).replace(/\n+$/, '');
  }

  /** the notes that were captured, in order */
  get facts(): string[] {
    return this.caught.slice();
  }

  private drain(force: boolean): string {
    let out = '';
    while (this.pend.length) {
      const i = this.pend.indexOf('[');
      if (i < 0) { out += this.pend; this.pend = ''; break; }
      if (i > 0) { out += this.pend.slice(0, i); this.pend = this.pend.slice(i); }

      const close = this.pend.indexOf(']');
      if (close >= 0) {
        const inner = this.pend.slice(0, close + 1);
        if (/^\[حفظ\s*:/.test(inner)) {
          this.caught.push(inner);
          this.pend = this.pend.slice(close + 1);
          continue;
        }
        out += this.pend.slice(0, 1);
        this.pend = this.pend.slice(1);
        continue;
      }

      // no closing bracket yet: wait a little, but never hold the answer hostage
      if (force || this.pend.length > 160) {
        out += this.pend.slice(0, 1);
        this.pend = this.pend.slice(1);
        continue;
      }
      break;
    }
    return out;
  }
}

/** pull the note body out of a captured [حفظ: ...] tag */
export function factBody(tag: string): string | null {
  const m = String(tag).match(/^\[حفظ\s*:\s*(.+?)\]$/);
  return m ? m[1].trim() : null;
}
