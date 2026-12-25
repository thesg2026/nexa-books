import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Bot, MessageCircle, Send, X } from 'lucide-react';
import { contact } from '../config/site';
import { answer, quick, type Reply } from '../data/bot';

type Msg = Reply & { from: 'you' | 'bot' };

/** Scripted helper. Nothing typed here is stored or sent anywhere. */
export function Floating({ tick }: { tick: number }) {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState('');
  const [log, setLog] = useState<Msg[]>([{ from: 'bot', text: 'Namaste. I give automated answers about NEXA Books. Pick a question or type one.' }]);
  const input = useRef<HTMLInputElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const end = useRef<HTMLDivElement>(null);
  const close = () => { setOpen(false); toggle.current?.focus(); };

  useEffect(() => { if (open) input.current?.focus(); }, [open]);
  useEffect(() => { end.current?.parentElement?.scrollTo({ top: end.current.offsetTop }); }, [log, open]);
  useEffect(() => { if (window.innerWidth < 700) setOpen(false); }, [tick]);

  const ask = (q: string) => {
    if (!q.trim()) return;
    setLog((l) => [...l, { from: 'you', text: q }, { from: 'bot', ...answer(q) }]);
    setText('');
  };
  const submit = (e: FormEvent) => { e.preventDefault(); ask(text); };

  return (
    <>
      {open && (
        <div className="chat" role="dialog" aria-label="NEXA Books assistant" onKeyDown={(e) => e.key === 'Escape' && close()}>
          <div className="chat__head"><Bot size={20} aria-hidden="true" /><span><strong>NEXA Books assistant</strong><small>Automated answers</small></span>
            <button type="button" onClick={close} aria-label="Close assistant"><X size={20} aria-hidden="true" /></button></div>
          <div className="chat__log" role="log" aria-live="polite">
            {log.map((m, i) => <div key={i} className={`msg msg--${m.from}`}>{m.text}{m.link && <a href={m.link[1]}>{m.link[0]} →</a>}</div>)}
            <div ref={end} />
          </div>
          <div className="chat__quick">{quick.map((q) => <button key={q} type="button" onClick={() => ask(q)}>{q}</button>)}</div>
          <form onSubmit={submit}>
            <label className="sr-only" htmlFor="chat-q">Your question</label>
            <input id="chat-q" ref={input} value={text} onChange={(e) => setText(e.target.value)} placeholder="Type a question" autoComplete="off" />
            <button type="submit" aria-label="Send question"><Send size={18} aria-hidden="true" /></button>
          </form>
        </div>
      )}
      <div className="fab">
        <a className="fab__wa" href={contact.whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp"><MessageCircle size={26} aria-hidden="true" /><span>WhatsApp</span></a>
        <button ref={toggle} type="button" className="fab__bot" aria-expanded={open} aria-label={open ? 'Close assistant' : 'Open assistant'} onClick={() => setOpen(!open)}>
          {open ? <X size={26} aria-hidden="true" /> : <Bot size={26} aria-hidden="true" />}<span>Ask us</span>
        </button>
      </div>
    </>
  );
}
