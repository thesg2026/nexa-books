import { PageHero } from '../components/Shared';
import { app, enquiry, routes, contact } from '../config/site';

/**
 * Placeholder until the accounting app is connected. Fields stay disabled so that
 * no password or personal detail is ever collected by this static site.
 */
export function Account({ mode }: { mode: 'login' | 'signup' }) {
  const login = mode === 'login';
  const fields = login ? [['Email', 'email'], ['Password', 'password']] : [['Full name', 'text'], ['Business name', 'text'], ['Email', 'email'], ['Password', 'password']];
  return (
    <>
      <PageHero kicker="Account" title={login ? 'Log in to NEXA Books' : 'Create your account'} lede="Online accounts are not open yet. Request pilot access and the team will reply." />
      <section className="sec">
        <div className="nb-wrap auth">
          <div className="auth__card">
            <p className="auth__note" role="note"><strong>Not open yet.</strong> These fields are switched off and nothing is collected.</p>
            <fieldset disabled>
              <legend className="sr-only">{login ? 'Log in' : 'Sign up'}</legend>
              {fields.map(([label, type]) => <label key={label}>{label}<input type={type} autoComplete="off" /></label>)}
              <button type="button" className="nb-btn nb-btn--navy">{login ? 'Log in' : 'Sign up'}</button>
            </fieldset>
            <p>{login ? <>New here? <a href={app.signupUrl}>Sign up</a></> : <>Already have access? <a href={app.loginUrl}>Log in</a></>}</p>
          </div>
          <div className="auth__side">
            <h2>Get pilot access</h2>
            <p>Send your business type, current software, number of users or branches, and the workflow you want to improve.</p>
            <div className="nb-actions">
              <a className="nb-btn nb-btn--gold" href={enquiry.pilot}>Request Pilot Access</a>
              <a className="nb-btn nb-btn--line" href={routes.preview}>Explore Product Preview</a>
            </div>
            <p>Or write to {contact.email}.</p>
          </div>
        </div>
      </section>
    </>
  );
}
