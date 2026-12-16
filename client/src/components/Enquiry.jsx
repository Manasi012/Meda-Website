import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { lockScroll } from '../lib/motion.js';
import EnquiryForm from './EnquiryForm.jsx';

const Ctx = createContext({ open: () => {} });
export const useEnquiry = () => useContext(Ctx);

// Site-wide enquiry drawer: any component can call useEnquiry().open({ project, title }).
export function EnquiryProvider({ children }) {
  const [state, setState] = useState(null);
  const [showFab, setShowFab] = useState(false);

  const open = useCallback((opts = {}) => setState({ title: 'Enquire Now', subject: 'general', ...opts }), []);
  const close = useCallback(() => setState(null), []);

  useEffect(() => {
    lockScroll(!!state);
    const onKey = (e) => e.key === 'Escape' && close();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [state, close]);

  useEffect(() => {
    const onScroll = () => setShowFab(window.scrollY > window.innerHeight * 0.8);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <Ctx.Provider value={{ open }}>
      {children}

      <button
        className={`fab ${showFab && !state ? 'is-shown' : ''}`}
        onClick={() => open()}
        data-magnetic
        aria-label="Enquire now"
      >
        <span className="fab__pulse" />
        Enquire Now
      </button>

      <div className={`drawer ${state ? 'is-open' : ''}`} aria-hidden={!state}>
        <div className="drawer__scrim" onClick={close} />
        <aside className="drawer__panel" role="dialog" aria-modal="true" aria-label={state?.title} data-lenis-prevent>
          <button className="drawer__close" onClick={close} aria-label="Close">
            <X size={22} strokeWidth={1.25} />
          </button>
          {state && (
            <>
              <span className="eyebrow">Meda Constructions</span>
              <h3 className="drawer__title">{state.title}</h3>
              <p className="muted drawer__text">
                {state.text || 'Share your details and our team will call you back with pricing, floor plans and a site visit slot.'}
              </p>
              <EnquiryForm
                key={`${state.project}-${state.subject}`}
                defaultProject={state.project || ''}
                defaultMessage={state.message || ''}
                subject={state.subject}
                compact
              />
            </>
          )}
        </aside>
      </div>
    </Ctx.Provider>
  );
}
