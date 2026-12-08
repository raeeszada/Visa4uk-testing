import { useState } from 'react';
import { Chat } from './Icons';

export default function ChatButton() {
  const [open, setOpen] = useState(false);
  return (
    <div className="chat">
      {open && (
        <div className="chat-panel" role="dialog" aria-label="Contact us">
          <strong>Need help?</strong>
          <p className="muted">We reply Mon–Sat, 9am–7pm UK time.</p>
          <a className="btn btn-primary" href="https://wa.me/447440724081" target="_blank" rel="noreferrer">Message on WhatsApp</a>
          <a className="btn btn-ghost" href="tel:+447440724081">Call +44 7440 724081</a>
        </div>
      )}
      <button className="chat-btn" aria-label={open ? 'Close help' : 'Open help'} onClick={() => setOpen(o => !o)}><Chat size={24} /></button>
    </div>
  );
}
