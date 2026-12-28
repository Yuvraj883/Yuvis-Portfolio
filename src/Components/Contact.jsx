import { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const RESUME_URL = 'https://drive.google.com/file/d/1xvNq4f3CeqXgyfoXZ_KscJDjOH_O6_7i/view';

function Contact() {
  const form = useRef();
  const [values, setValues] = useState({
    from_name: '',
    from_email: '',
    message: '',
  });
  const [status, setStatus] = useState('idle'); // 'idle' | 'sending' | 'sent' | 'error'

  const onChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value });
  };

  const sendEmail = (e) => {
    e.preventDefault();
    setStatus('sending');
    emailjs
      .sendForm('service_fljlucc', 'template_dihkdzp', form.current, '0_W1NUKR-qvMvdk7o')
      .then(() => {
        setValues({ from_name: '', from_email: '', message: '' });
        setStatus('sent');
        setTimeout(() => {
          setStatus('idle');
        }, 5000);
      })
      .catch((error) => {
        console.error('Error sending email:', error);
        setStatus('error');
      });
  };

  return (
    <footer className="bg-[#0F172A] text-white">
      <div className="max-w-6xl mx-auto px-6 lg:px-10 pt-20 pb-16 lg:pt-24 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-white">
              Get in touch
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300 max-w-md">
              Open to conversations about applied AI engineering, LLM evaluation systems, backend architecture, and new product opportunities. Send a note and I will respond promptly.
            </p>

            <div className="mt-8 space-y-3 text-sm">
              <a
                href="https://www.linkedin.com/in/yuvraj-singh-2942781a3/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-slate-200 hover:text-emerald-400 transition-colors w-fit"
              >
                <FaLinkedin size={18} />
                <span>linkedin.com/in/yuvraj-singh-2942781a3</span>
              </a>
              <a
                href="https://github.com/Yuvraj883"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-slate-200 hover:text-emerald-400 transition-colors w-fit"
              >
                <FaGithub size={18} />
                <span>github.com/Yuvraj883</span>
              </a>
              <div className="pt-2">
                <a
                  href={RESUME_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center border border-slate-600 hover:border-slate-300 text-white text-sm font-medium px-4 py-2 rounded-md transition-colors"
                >
                  Open resume
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form ref={form} onSubmit={sendEmail} className="space-y-5 bg-slate-900/80 border border-slate-800 rounded-xl p-6 sm:p-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="from_name" className="block text-sm font-medium text-slate-200 mb-2">
                    Full name
                  </label>
                  <input
                    id="from_name"
                    name="from_name"
                    type="text"
                    required
                    value={values.from_name}
                    onChange={onChange}
                    placeholder="Alex Morgan"
                    className="w-full rounded-md bg-slate-950 border border-slate-700 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="from_email" className="block text-sm font-medium text-slate-200 mb-2">
                    Email address
                  </label>
                  <input
                    id="from_email"
                    name="from_email"
                    type="email"
                    required
                    value={values.from_email}
                    onChange={onChange}
                    placeholder="alex@company.com"
                    className="w-full rounded-md bg-slate-950 border border-slate-700 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-200 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  value={values.message}
                  onChange={onChange}
                  placeholder="Share context on a role, project, or question."
                  className="w-full rounded-md bg-slate-950 border border-slate-700 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none resize-y"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="inline-flex items-center justify-center bg-emerald-600 hover:bg-emerald-500 disabled:opacity-60 text-white text-sm font-medium px-6 py-2.5 rounded-md transition-colors"
                >
                  {status === 'sending' ? 'Sending...' : 'Send message'}
                </button>

                {status === 'sent' && (
                  <p role="status" className="text-sm font-medium text-emerald-400">
                    Message sent. Thank you for reaching out.
                  </p>
                )}
                {status === 'error' && (
                  <p role="alert" className="text-sm font-medium text-rose-400">
                    Could not send message. Please try again or reach out on LinkedIn.
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-800">
        <div className="max-w-6xl mx-auto px-6 lg:px-10 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-slate-400">
          <p>© 2026 Yuvraj Singh. Applied AI & Backend Engineering.</p>
          <p>New Delhi / Gurugram, India</p>
        </div>
      </div>
    </footer>
  );
}

export default Contact;
