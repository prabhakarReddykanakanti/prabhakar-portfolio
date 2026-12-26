import { useState } from 'react'
import {
  ArrowDownLeft, ArrowLeftRight, Check, CheckCheck, Clock3, HandCoins,
  MapPin, Navigation, PhoneCall, RotateCcw, ShieldCheck, Signal, Wifi,
} from 'lucide-react'

const offers = [
  { name: 'Aarav', amount: '500' },
  { name: 'Meera', amount: '300' },
  { name: 'Riya', amount: '200' },
]

function Request() {
  return (
    <>
      <h4>New request</h4>
      <div className="choice"><span>Need cash</span><span>Send UPI</span></div>
      <div className="amount">₹500</div>
      <div className="meeting"><MapPin /><div><small>Meeting spot</small><strong>Library entrance</strong></div></div>
      <p className="app-muted">You’ll send ₹500 by UPI in exchange for cash.</p>
    </>
  )
}

function Nearby() {
  return (
    <>
      <div className="app-heading"><h4>Cash offers</h4><Navigation size={18} /></div>
      <p className="app-muted">People nearby who need UPI</p>
      <div className="request-list">
        {offers.map(({ name, amount }) => (
          <div className="request" key={name}>
            <div className="request-icon"><ArrowDownLeft /></div>
            <div><strong>{name}</strong><small><MapPin />Library entrance</small></div>
            <b>₹{amount}</b>
          </div>
        ))}
      </div>
    </>
  )
}

function Matches({ partial, choose }: { partial: boolean, choose: (partial: boolean) => void }) {
  return (
    <>
      <h4>Matching offers</h4>
      <p className="app-muted">Choose how to receive ₹500 in cash.</p>
      <button className="offer" aria-pressed={!partial} onClick={() => choose(false)}>
        <strong>Exact match</strong>{!partial && <Check />}
        <span>Aarav</span><b>₹500</b>
      </button>
      <button className="offer" aria-pressed={partial} onClick={() => choose(true)}>
        <strong>Partial offers</strong>{partial && <Check />}
        <span>Meera + Riya</span><b>₹300 + ₹200</b>
      </button>
      <small><MapPin />Library entrance</small>
    </>
  )
}

function Reservation({ names }: { names: string }) {
  return (
    <>
      <h4>Offer accepted</h4>
      <div className="exchange"><span>Get cash<b>₹500</b></span><span>Send by UPI<b>₹500</b></span></div>
      <div className="meeting"><MapPin /><div><small>Meet {names}</small><strong>Library entrance</strong></div></div>
      <div className="reservation"><Clock3 />₹500 reserved for you</div>
      <p className="app-muted">This offer stays reserved until the exchange finishes or the reservation expires.</p>
    </>
  )
}

function Consent({ names }: { names: string }) {
  return (
    <>
      <h4>Share contacts</h4>
      <div className="consent"><ShieldCheck />Contact details stay private until everyone agrees.</div>
      <div className="approvals">
        <p><Check />{names} agreed</p>
        <p><PhoneCall />Your consent is needed</p>
      </div>
      <p className="app-muted">Agree to share contact details for this exchange.</p>
    </>
  )
}

function Handoff({ names }: { names: string }) {
  return (
    <>
      <h4>Confirm exchange</h4>
      <div className="reservation"><ShieldCheck />Contact details shared</div>
      <div className="meeting"><MapPin /><strong>Library entrance</strong></div>
      <div className="approvals">
        <p><Check />{names} confirmed</p>
        <p><Clock3 />Waiting for you</p>
      </div>
      <p className="app-muted">Confirm once you’ve received ₹500 and sent the UPI payment.</p>
    </>
  )
}

function Completion({ names }: { names: string }) {
  return (
    <div className="confirmation">
      <div className="success"><CheckCheck /></div>
      <h4>Exchange complete</h4>
      <div className="amount">₹500</div>
      <p className="app-muted">Cash received · UPI sent</p>
      <small><Check />You confirmed</small>
      <small><Check />{names} confirmed</small>
    </div>
  )
}

const actions = ['Find offers', 'Compare matches', 'Accept offer', 'Review consent', 'Agree and share', 'Confirm exchange', 'Replay exchange']

export function Phone({ step, next }: { step: number, next: () => void }) {
  const [partial, setPartial] = useState(false)
  const names = partial ? 'Meera and Riya' : 'Aarav'
  const screens = [
    <Request key="request" />, <Nearby key="nearby" />, <Matches key="matches" partial={partial} choose={setPartial} />,
    <Reservation key="reservation" names={names} />, <Consent key="consent" names={names} />,
    <Handoff key="handoff" names={names} />, <Completion key="complete" names={names} />,
  ]
  return (
    <div className="phone">
      <div className="phone-frame">
        <div className="phone-screen">
          <div className="status-bar" aria-hidden="true">
            <b>9:41</b><i /><Signal /><Wifi /><span />
          </div>
          <div className="app-logo"><HandCoins />CampusCash</div>
          <div className="phone-content" key={step}>{screens[step]}</div>
          <button className="phone-action" onClick={() => {
            if (step === actions.length - 1) setPartial(false)
            next()
          }}>
            {step === 6 ? <RotateCcw /> : <ArrowLeftRight />}{actions[step]}
          </button>
          <div className="home-bar" />
          <div className="phone-glare" />
        </div>
      </div>
    </div>
  )
}
