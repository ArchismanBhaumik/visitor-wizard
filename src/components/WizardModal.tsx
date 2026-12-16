import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  Clock3,
  Search,
  ShieldCheck,
  UserRound,
  X,
} from 'lucide-react';
import { hostName } from '../lib/visitDisplay';
import { visitorSchema, visitSchema } from '../lib/validation';
import { hosts, useVisitorStore } from '../store/useVisitorStore';
import { FieldError } from './FieldError';

type VisitorFields = { name: string; contact: string };
type VisitFields = { purpose: string; hostEmployee: string };

export function WizardModal({
  onClose,
  onSuccess,
  hostSearch,
  setHostSearch,
}: {
  onClose: () => void;
  onSuccess: () => void;
  hostSearch: string;
  setHostSearch: (v: string) => void;
}) {
  const { draft, setDraft, step, setStep } = useVisitorStore();
  const [hostOpen, setHostOpen] = useState(false);
  const visitorForm = useForm<VisitorFields>({
    resolver: zodResolver(visitorSchema),
    mode: 'onChange',
    defaultValues: { name: draft.name, contact: draft.contact },
  });
  const visitForm = useForm<VisitFields>({
    resolver: zodResolver(visitSchema),
    mode: 'onChange',
    defaultValues: { purpose: draft.purpose, hostEmployee: draft.hostEmployee },
  });
  const name = visitorForm.watch('name');
  const contact = visitorForm.watch('contact');
  const purpose = visitForm.watch('purpose');
  const hostEmployee = visitForm.watch('hostEmployee');
  const matchingHosts = hosts.filter(h =>
    `${h.name} ${h.id}`.toLowerCase().includes(hostSearch.toLowerCase()),
  );
  const nextOne = async () => {
    const ok = await visitorForm.trigger();
    if (ok) {
      setDraft({ name, contact });
      setStep(2);
    }
  };
  const nextTwo = async () => {
    const ok = await visitForm.trigger();
    if (ok) {
      setDraft({ purpose, hostEmployee });
      setStep(3);
    }
  };
  const editStep = (s: number) => {
    setDraft({
      name: visitorForm.getValues('name') || draft.name,
      contact: visitorForm.getValues('contact') || draft.contact,
      purpose: visitForm.getValues('purpose') || draft.purpose,
      hostEmployee: visitForm.getValues('hostEmployee') || draft.hostEmployee,
    });
    setStep(s);
  };
  const submit = () => {
    onSuccess();
  };
  return (
    <div
      className="modal-backdrop"
      onMouseDown={e => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <section
        className="wizard-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="wizard-title"
      >
        <div className="modal-top">
          <div className="modal-brand">
            <div className="modal-brand-icon">
              <UserRound size={17} />
            </div>
            <div>
              <span>VISITOR REGISTRATION</span>
              <strong id="wizard-title">New visitor pass</strong>
            </div>
          </div>
          <button className="modal-close" onClick={onClose}>
            <X size={19} />
          </button>
        </div>
        <div className="wizard-progress">
          <div className="progress-steps">
            {['Visitor details', 'Visit details', 'Review & submit'].map(
              (label, i) => (
                <div
                  className={`progress-step ${step === i + 1 ? 'current' : step > i + 1 ? 'complete' : ''}`}
                  key={label}
                >
                  <div className="progress-node">
                    {step > i + 1 ? <Check size={13} /> : i + 1}
                  </div>
                  <span>{label}</span>
                </div>
              ),
            )}
          </div>
          <div className="progress-track">
            <div style={{ width: `${(step - 1) * 50}%` }} />
          </div>
        </div>
        <div className="modal-body">
          {step === 1 && (
            <>
              <div className="form-intro">
                <span className="form-step-label">STEP 01 / 03</span>
                <h2>Who's visiting today?</h2>
                <p>Let's start with a few details about your visitor.</p>
              </div>
              <form
                onSubmit={e => {
                  e.preventDefault();
                  void nextOne();
                }}
                noValidate
              >
                <div className="field">
                  <label htmlFor="visitor-name">
                    Full name <span>*</span>
                  </label>
                  <input
                    id="visitor-name"
                    placeholder="e.g. Priya Sharma"
                    {...visitorForm.register('name')}
                    onChange={e => {
                      visitorForm.setValue('name', e.target.value, {
                        shouldValidate: true,
                      });
                      setDraft({ name: e.target.value });
                    }}
                  />
                  <FieldError
                    message={visitorForm.formState.errors.name?.message}
                  />
                </div>
                <div className="field">
                  <label htmlFor="visitor-contact">
                    Contact number <span>*</span>
                  </label>
                  <div className="phone-input">
                    <span>🇮🇳 +91</span>
                    <input
                      id="visitor-contact"
                      placeholder="98765 43210"
                      value={contact.replace(/^\+91\s?/, '')}
                      onChange={e => {
                        const val = e.target.value.replace(/\s/g, '');
                        visitorForm.setValue('contact', val, {
                          shouldValidate: true,
                        });
                        setDraft({ contact: val });
                      }}
                    />
                  </div>
                  <FieldError
                    message={visitorForm.formState.errors.contact?.message}
                  />
                  <span className="field-hint">
                    10-digit mobile number. +91 prefix is optional.
                  </span>
                </div>
                <div className="form-assurance">
                  <ShieldCheck size={16} />
                  <span>
                    Visitor information is handled securely and only shared with
                    the assigned host.
                  </span>
                </div>
                <div className="modal-actions">
                  <button
                    type="button"
                    className="text-button"
                    onClick={onClose}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="primary-button"
                    disabled={!visitorForm.formState.isValid}
                  >
                    Continue <ArrowRight size={16} />
                  </button>
                </div>
              </form>
            </>
          )}
          {step === 2 && (
            <>
              <div className="form-intro">
                <span className="form-step-label">STEP 02 / 03</span>
                <h2>What's the visit about?</h2>
                <p>Choose a purpose and the employee they're here to see.</p>
              </div>
              <form
                onSubmit={e => {
                  e.preventDefault();
                  void nextTwo();
                }}
                noValidate
              >
                <div className="field">
                  <label htmlFor="visit-purpose">
                    Purpose of visit <span>*</span>
                  </label>
                  <div className="select-wrap">
                    <select
                      id="visit-purpose"
                      value={purpose}
                      onChange={e => {
                        visitForm.setValue('purpose', e.target.value, {
                          shouldValidate: true,
                        });
                        setDraft({ purpose: e.target.value });
                      }}
                    >
                      <option value="">Select a purpose</option>
                      <option>Meeting</option>
                      <option>Interview</option>
                      <option>Delivery</option>
                      <option>Maintenance</option>
                    </select>
                    <ChevronDown size={16} />
                  </div>
                  <FieldError
                    message={visitForm.formState.errors.purpose?.message}
                  />
                </div>
                <div className="field">
                  <label>
                    Host employee <span>*</span>
                  </label>
                  <div className="host-picker">
                    <button
                      type="button"
                      className={`host-picker-trigger ${hostOpen ? 'picker-open' : ''}`}
                      onClick={() => setHostOpen(!hostOpen)}
                    >
                      <div className="host-selected-avatar">
                        {hostEmployee ? (
                          hostName(hostEmployee)
                            .split(' ')
                            .map(s => s[0])
                            .join('')
                        ) : (
                          <UserRound size={16} />
                        )}
                      </div>
                      <span
                        className={
                          hostEmployee ? 'selected-host' : 'placeholder-host'
                        }
                      >
                        {hostEmployee
                          ? hostName(hostEmployee)
                          : 'Search and select a host'}
                      </span>
                      <ChevronDown size={16} />
                    </button>
                    {hostOpen && (
                      <div className="host-dropdown">
                        <div className="host-search">
                          <Search size={15} />
                          <input
                            autoFocus
                            placeholder="Search by name or ID..."
                            value={hostSearch}
                            onChange={e => setHostSearch(e.target.value)}
                          />
                          <button
                            type="button"
                            onClick={() => setHostSearch('')}
                          >
                            <X size={14} />
                          </button>
                        </div>
                        {matchingHosts.length ? (
                          matchingHosts.map(h => (
                            <button
                              type="button"
                              className="host-option"
                              key={h.id}
                              onClick={() => {
                                visitForm.setValue('hostEmployee', h.id, {
                                  shouldValidate: true,
                                });
                                setDraft({ hostEmployee: h.id });
                                setHostOpen(false);
                                setHostSearch('');
                              }}
                            >
                              <div className="host-option-avatar">
                                {h.name
                                  .split(' ')
                                  .map(s => s[0])
                                  .join('')}
                              </div>
                              <span>
                                <strong>{h.name}</strong>
                                <small>{h.id}</small>
                              </span>
                              {hostEmployee === h.id && <Check size={16} />}
                            </button>
                          ))
                        ) : (
                          <div className="host-empty">No hosts found</div>
                        )}
                      </div>
                    )}
                  </div>
                  <FieldError
                    message={visitForm.formState.errors.hostEmployee?.message}
                  />
                </div>
                <div className="selected-visitor">
                  <div className="selected-visitor-icon">
                    <UserRound size={17} />
                  </div>
                  <div>
                    <span>VISITOR</span>
                    <strong>{draft.name || name || 'Visitor name'}</strong>
                    <small>{draft.contact || contact}</small>
                  </div>
                  <CheckCircle2 size={17} />
                </div>
                <div className="modal-actions">
                  <button
                    type="button"
                    className="back-button"
                    onClick={() => editStep(1)}
                  >
                    <ChevronLeft size={16} /> Back
                  </button>
                  <button
                    type="submit"
                    className="primary-button"
                    disabled={!visitForm.formState.isValid}
                  >
                    Review details <ArrowRight size={16} />
                  </button>
                </div>
              </form>
            </>
          )}
          {step === 3 && (
            <>
              <div className="form-intro">
                <span className="form-step-label">STEP 03 / 03</span>
                <h2>Ready to check them in?</h2>
                <p>Take a moment to review the visitor information.</p>
              </div>
              <div className="review-card">
                <div className="review-section">
                  <div className="review-section-head">
                    <div>
                      <span>01 / VISITOR</span>
                      <strong>Personal details</strong>
                    </div>
                    <button onClick={() => editStep(1)}>
                      Edit <ArrowUpRight size={13} />
                    </button>
                  </div>
                  <div className="review-line">
                    <span>Full name</span>
                    <strong>{draft.name}</strong>
                  </div>
                  <div className="review-line">
                    <span>Contact number</span>
                    <strong>{draft.contact}</strong>
                  </div>
                </div>
                <div className="review-divider" />
                <div className="review-section">
                  <div className="review-section-head">
                    <div>
                      <span>02 / VISIT</span>
                      <strong>Visit information</strong>
                    </div>
                    <button onClick={() => editStep(2)}>
                      Edit <ArrowUpRight size={13} />
                    </button>
                  </div>
                  <div className="review-line">
                    <span>Purpose</span>
                    <strong>{draft.purpose}</strong>
                  </div>
                  <div className="review-line">
                    <span>Host employee</span>
                    <strong>{hostName(draft.hostEmployee)}</strong>
                  </div>
                </div>
              </div>
              <div className="pending-note">
                <Clock3 size={17} />
                <div>
                  <strong>Pending host approval</strong>
                  <span>
                    The assigned host will be notified once you submit.
                  </span>
                </div>
              </div>
              <div className="modal-actions">
                <button
                  type="button"
                  className="back-button"
                  onClick={() => editStep(2)}
                >
                  <ChevronLeft size={16} /> Back
                </button>
                <button
                  type="button"
                  className="primary-button"
                  onClick={submit}
                >
                  Submit registration <ArrowRight size={16} />
                </button>
              </div>
            </>
          )}
        </div>
        <div className="modal-bottom">
          <span>
            <ShieldCheck size={13} /> Secure visitor management
          </span>
          <span>
            Need help?{' '}
            <a href="mailto:support@visitoros.example">Contact support</a>
          </span>
        </div>
      </section>
    </div>
  );
}
