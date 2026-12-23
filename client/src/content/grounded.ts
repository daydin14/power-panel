import type { Article, TroubleTree } from '../lib/types';

/**
 * Grounded content — troubleshooting trees, meter guides, PPE, lockout/tagout.
 * Plain English and safety-first. These trees help you decide what is likely
 * wrong and when to stop; they are not a substitute for training, supervision,
 * the adopted NEC edition, manufacturer instructions, or a licensed
 * electrician. Nothing here asks you to open a panel and work inside it:
 * panel-internal diagnosis is qualified-person work with the right PPE.
 */
const REVIEWED = '2026-12-23';

export const TROUBLE_TREES: TroubleTree[] = [
  {
    id: 'breaker-trips-immediately',
    title: 'Breaker Trips Immediately',
    summary:
      'The breaker will not stay on, or trips the instant a load starts. That speed points to a fault, not a slow overload.',
    symptom: 'Breaker trips right away when reset, or the moment something is switched on.',
    root: 'danger-signs',
    nodes: {
      'danger-signs': {
        kind: 'question',
        prompt: 'Is there any burning smell, heat, buzzing, sizzling, sparks, or scorch marks at the panel, a receptacle, or an appliance?',
        help: 'Check with your eyes and nose only. Do not touch anything that feels hot or looks damaged.',
        options: [
          { label: 'Yes, something smells, sounds, or looks wrong', next: 'result-danger' },
          { label: 'No warning signs', next: 'loads-unplugged' },
        ],
      },
      'loads-unplugged': {
        kind: 'question',
        prompt: 'Unplug everything on the circuit and switch all its lights off. Reset the breaker once (fully OFF, then ON). What happens?',
        help: 'Reset it once for this test. Repeatedly forcing a breaker that keeps tripping can damage it and hides a real fault.',
        options: [
          { label: 'It trips again immediately, with nothing plugged in', next: 'breaker-type' },
          { label: 'It holds with everything unplugged', next: 'one-load-at-a-time' },
        ],
      },
      'breaker-type': {
        kind: 'question',
        prompt: 'Is this a GFCI or AFCI breaker (it has a TEST button, and often an indicator light or label)?',
        help: 'You can read the label on the breaker handle without removing the panel cover. Do not open the panel to check.',
        options: [
          { label: 'Yes, GFCI or AFCI breaker', next: 'result-fault-downstream' },
          { label: 'No, plain breaker — or I am not sure', next: 'result-short-circuit' },
        ],
      },
      'one-load-at-a-time': {
        kind: 'question',
        prompt: 'Plug loads back in and switch lights on one at a time. What trips it?',
        options: [
          { label: 'One specific appliance or light trips it instantly', next: 'result-bad-load' },
          { label: 'It only trips when several things run together', next: 'result-combined-load' },
          { label: 'Nothing trips it now', next: 'result-monitor' },
        ],
      },
      'result-danger': {
        kind: 'result',
        title: 'Stop — possible overheating or arcing',
        severity: 'danger',
        causes: [
          'A loose or damaged connection overheating under load',
          'Damaged insulation arcing inside a box, device, or appliance',
          'A failing breaker or bus connection in the panel',
        ],
        nextSteps: [
          'Leave the breaker OFF. Do not reset it again.',
          'Keep people away from anything hot, smoking, or sparking.',
          'If there is fire or smoke, get out and call 911.',
        ],
        callPro: 'Call a licensed electrician now — heat, smell, buzzing, or scorching means the fault is already damaging something. Call 911 first if there is fire or smoke.',
      },
      'result-fault-downstream': {
        kind: 'result',
        title: 'Ground fault or arc fault on the circuit',
        severity: 'caution',
        causes: [
          'Moisture in an outdoor, bathroom, garage, or kitchen device',
          'A damaged cord or appliance leaking current to ground',
          'Nicked insulation or a loose connection arcing (AFCI) somewhere on the run',
          'A failed GFCI/AFCI breaker itself — possible, but check the circuit first',
        ],
        nextSteps: [
          'Leave the breaker off and unplug everything, including anything outdoors or in a garage or bathroom.',
          'Look for water, damage, or recent work (a new screw or nail through a cable is a classic cause).',
          'Note any indicator-light pattern on the breaker and report it to the electrician — many models encode the trip reason.',
        ],
        callPro: 'Call a licensed electrician if it trips with everything unplugged. Finding a ground or arc fault in walls and boxes means de-energized testing by a qualified person.',
      },
      'result-short-circuit': {
        kind: 'result',
        title: 'Likely short circuit in the fixed wiring',
        severity: 'danger',
        causes: [
          'Hot conductor touching neutral or ground in a box or cable',
          'A screw, nail, or staple driven through a cable',
          'Melted or crushed insulation, or a failed device shorting internally',
          'Less commonly, a failed breaker',
        ],
        nextSteps: [
          'Leave the breaker OFF. An instant trip with no loads means the fault is in the wiring itself.',
          'Think about recent work: new shelves, pictures, flooring, or a device change on that circuit.',
          'Do not keep resetting it to see if it holds this time.',
        ],
        callPro: 'Call a licensed electrician. Locating a short means opening boxes on a de-energized, verified circuit and testing segment by segment.',
      },
      'result-bad-load': {
        kind: 'result',
        title: 'That appliance or fixture is faulty',
        severity: 'caution',
        causes: [
          'Internal short or ground fault in the appliance',
          'Damaged cord or plug',
          'A failing motor or heating element drawing fault current at startup',
        ],
        nextSteps: [
          'Leave that appliance unplugged and do not use it.',
          'Inspect the cord and plug for damage — if damaged, retire or repair the appliance, do not tape it up.',
          'Confirm the rest of the circuit runs normally without it.',
        ],
        callPro: 'Call an appliance repair service, or an electrician if the trip happens with a hardwired fixture or if the receptacle shows heat or damage.',
      },
      'result-combined-load': {
        kind: 'result',
        title: 'Combined loads exceed the circuit',
        severity: 'info',
        causes: [
          'Several heavy loads (heater, microwave, hair dryer, toaster) sharing one circuit',
          'Motor startup surge on top of an already loaded circuit',
        ],
        nextSteps: [
          'Move one heavy appliance to a receptacle on a different circuit.',
          'Add up nameplate amps and compare with the breaker size — the total should stay comfortably under it.',
          'Never install a larger breaker to stop tripping; the breaker protects the wire in the wall.',
        ],
        callPro: 'Call a licensed electrician if you need a new dedicated circuit, or if tripping continues at loads well under the breaker rating.',
      },
      'result-monitor': {
        kind: 'result',
        title: 'No fault found right now — monitor it',
        severity: 'info',
        causes: [
          'A one-time event: a motor surge, a momentary overload, or a plug inserted at a bad angle',
          'An intermittent fault that only appears with heat, moisture, or vibration',
        ],
        nextSteps: [
          'Note the date, time, and what was running, in case it happens again.',
          'If it trips again, repeat the unplug-everything test and pay attention to what was on.',
          'Treat a second unexplained trip as a real fault, not bad luck.',
        ],
        callPro: 'Call a licensed electrician if it trips again without an obvious overload, or if any heat, smell, or buzzing appears.',
      },
    },
    relatedProcedures: ['replace-breaker', 'test-circuit-multimeter'],
    relatedTerms: ['breaker', 'overcurrent', 'ground-fault', 'afci', 'gfci'],
    keywords: 'instant trip short circuit ground fault arc fault will not reset',
    lastReviewed: REVIEWED,
  },
  {
    id: 'breaker-trips-after-minutes',
    title: 'Breaker Trips After a Few Minutes',
    summary:
      'A delayed trip is usually the breaker thermal element responding to sustained overload — or to heat from a bad connection.',
    symptom: 'Circuit runs for minutes, then the breaker trips.',
    root: 'danger-signs',
    nodes: {
      'danger-signs': {
        kind: 'question',
        prompt: 'Is the breaker or panel warm, or is there any burning smell, buzzing, or discoloration anywhere on the circuit?',
        help: 'A breaker that is slightly warm under heavy load can be normal; hot, smelly, or buzzing is not.',
        options: [
          { label: 'Yes — hot, smelly, buzzing, or discolored', next: 'result-danger' },
          { label: 'No, everything looks and smells normal', next: 'what-is-running' },
        ],
      },
      'what-is-running': {
        kind: 'question',
        prompt: 'When it trips, what is running on that circuit?',
        help: 'Remember hidden loads: a fridge, space heater, dehumidifier, or a receptacle in another room may share the circuit.',
        options: [
          { label: 'Two or more heavy loads at once (heater, microwave, hair dryer, toaster oven)', next: 'add-up-amps' },
          { label: 'Just one appliance', next: 'single-appliance' },
          { label: 'Nothing obvious, or it trips at odd times', next: 'time-pattern' },
        ],
      },
      'add-up-amps': {
        kind: 'question',
        prompt: 'Add up the nameplate amps (or watts divided by 120) of everything running. Is the total near or over the breaker size?',
        options: [
          { label: 'Yes, at or over the breaker rating', next: 'result-overload' },
          { label: 'No, well under — or I cannot tell', next: 'result-measure' },
        ],
      },
      'single-appliance': {
        kind: 'question',
        prompt: 'Does it trip with only that one appliance running, and is that appliance near the breaker size by itself?',
        options: [
          { label: 'The appliance alone is close to the breaker rating', next: 'result-overload' },
          { label: 'The appliance is small compared with the breaker', next: 'result-appliance-or-connection' },
        ],
      },
      'time-pattern': {
        kind: 'question',
        prompt: 'Does it trip at a similar time of day, or when something automatic runs (fridge defrost, sump pump, furnace, water heater, timer)?',
        options: [
          { label: 'Yes, there is a pattern', next: 'result-hidden-load' },
          { label: 'No pattern I can find', next: 'result-measure' },
        ],
      },
      'result-danger': {
        kind: 'result',
        title: 'Stop — heat means a connection problem',
        severity: 'danger',
        causes: [
          'Loose terminal or lug heating up under load',
          'A failing breaker or damaged bus stab in the panel',
          'Overloaded conductors or a deteriorating splice',
        ],
        nextSteps: [
          'Turn the breaker OFF and leave it off.',
          'Do not open the panel to investigate — service and panel internals are qualified-person work.',
          'If there is smoke or fire, get out and call 911.',
        ],
        callPro: 'Call a licensed electrician promptly. Heat at a breaker or device is how electrical fires start.',
      },
      'result-overload': {
        kind: 'result',
        title: 'Sustained overload — the breaker is doing its job',
        severity: 'info',
        causes: [
          'Total running load at or above the breaker rating for several minutes',
          'A continuous load (running 3 hours or more) sized without the 125 percent factor the NEC generally requires',
        ],
        nextSteps: [
          'Move one heavy load to a different circuit, or run heavy appliances one at a time.',
          'Consider a dedicated circuit for a microwave, heater, or workshop load that trips regularly.',
          'Never upsize the breaker without upsizing the conductors — that removes the wire protection.',
        ],
        callPro: 'Call a licensed electrician to add a circuit if the load is legitimate and recurring, rather than living with trips.',
      },
      'result-measure': {
        kind: 'result',
        title: 'Needs measurement: actual current, then connections',
        severity: 'caution',
        causes: [
          'A hidden load you have not accounted for',
          'A loose connection adding heat that the breaker senses',
          'A breaker that has weakened with age or repeated trips',
          'An appliance drawing more than its nameplate as it fails',
        ],
        nextSteps: [
          'Map the circuit: switch the breaker off and find everything that loses power.',
          'A qualified person can clamp-meter the actual current and compare it with the breaker rating.',
          'Keep a log of when it trips and what was running — it speeds up diagnosis.',
        ],
        callPro: 'Call a licensed electrician if measured load is well under the rating but trips continue. Checking breaker and terminal condition inside the panel is qualified work with PPE.',
      },
      'result-appliance-or-connection': {
        kind: 'result',
        title: 'Appliance failing, or a hot connection on its path',
        severity: 'caution',
        causes: [
          'Motor or heating element drawing excess current as it heats up',
          'Loose receptacle terminals or a worn receptacle heating under load',
          'A backstab connection that has loosened over time',
        ],
        nextSteps: [
          'Stop using that appliance on that receptacle until it is sorted out.',
          'Check whether the plug or receptacle face gets warm during use — warmth means stop and escalate.',
          'Try the appliance briefly on a different circuit only if it shows no damage or smell; if it trips there too, the appliance is the problem.',
        ],
        callPro: 'Call an electrician if the receptacle or plug shows heat or discoloration, and an appliance technician if the appliance trips multiple circuits.',
      },
      'result-hidden-load': {
        kind: 'result',
        title: 'An automatic or hidden load is joining in',
        severity: 'info',
        causes: [
          'Refrigerator defrost cycle, sump pump, furnace blower, or water heater sharing the circuit',
          'A timer, photocell, or EV charger scheduled to run',
          'A receptacle in another room or the garage on the same circuit',
        ],
        nextSteps: [
          'Map the circuit fully by switching the breaker off and checking every room.',
          'Move plug-in loads so the automatic load has the circuit mostly to itself.',
          'Label the panel directory with what you found.',
        ],
        callPro: 'Call a licensed electrician if a fixed appliance like a furnace or water heater shares a general circuit — it may need its own dedicated circuit.',
      },
    },
    relatedProcedures: ['replace-breaker', 'label-panel-circuit', 'test-circuit-multimeter'],
    relatedTerms: ['breaker', 'overcurrent', 'current', 'clamp-meter', 'branch-circuit'],
    keywords: 'delayed trip thermal overload minutes heater microwave',
    lastReviewed: REVIEWED,
  },
  {
    id: 'dead-receptacle',
    title: 'Dead Receptacle',
    summary:
      'One receptacle with no power. Check scope, GFCI protection, and the breaker before suspecting the wiring.',
    symptom: 'A receptacle (or a group of them) has no power.',
    root: 'danger-signs',
    nodes: {
      'danger-signs': {
        kind: 'question',
        prompt: 'Does the receptacle show scorching, melting, cracks, heat, or a burning smell?',
        options: [
          { label: 'Yes, it looks or smells damaged', next: 'result-danger' },
          { label: 'No, it looks normal', next: 'scope' },
        ],
      },
      scope: {
        kind: 'question',
        prompt: 'Test nearby receptacles with a lamp or plug-in tester. How much is dead?',
        options: [
          { label: 'Only this one receptacle', next: 'half-works' },
          { label: 'Several receptacles, or a whole room', next: 'gfci-check' },
        ],
      },
      'half-works': {
        kind: 'question',
        prompt: 'Does one half of the duplex receptacle work while the other half is dead?',
        help: 'A split receptacle often has one half switched (for a lamp) and one half always on.',
        options: [
          { label: 'Yes, one half works', next: 'result-switched-half' },
          { label: 'Both halves are dead', next: 'gfci-check' },
        ],
      },
      'gfci-check': {
        kind: 'question',
        prompt: 'Is there a GFCI receptacle nearby — bathroom, kitchen, garage, outdoors, laundry — that may protect this one? Press its TEST, then RESET.',
        help: 'One GFCI can protect plain receptacles downstream, sometimes in another room. Check them all.',
        options: [
          { label: 'Resetting a GFCI brought power back', next: 'result-protection-tripped' },
          { label: 'A GFCI will not reset', next: 'result-gfci-no-power' },
          { label: 'No GFCI found, or resetting changed nothing', next: 'breaker-check' },
        ],
      },
      'breaker-check': {
        kind: 'question',
        prompt: 'Check the panel. Is a breaker tripped (middle position or colored flag)? Reset it fully OFF, then ON, once.',
        options: [
          { label: 'It was tripped and now holds, power is back', next: 'result-protection-tripped' },
          { label: 'It trips again right away', next: 'result-fault' },
          { label: 'No breaker was tripped', next: 'result-open-connection' },
        ],
      },
      'result-danger': {
        kind: 'result',
        title: 'Stop — damaged device',
        severity: 'danger',
        causes: [
          'Overheating from a loose connection or overloaded device',
          'Arcing inside a worn or damaged receptacle',
        ],
        nextSteps: [
          'Turn the circuit breaker OFF and leave it off.',
          'Do not plug anything into that receptacle.',
          'If there is smoke or fire, get out and call 911.',
        ],
        callPro: 'Call a licensed electrician to replace the device and inspect the wiring in the box. Heat damage often extends to the conductors.',
      },
      'result-switched-half': {
        kind: 'result',
        title: 'Probably a switched half-receptacle',
        severity: 'info',
        causes: [
          'One half is controlled by a wall switch, commonly for a lamp',
          'The connecting tab on the hot side was removed to split the receptacle',
        ],
        nextSteps: [
          'Try the wall switches in the room and see if the dead half comes alive.',
          'If you want both halves always on, that is a wiring change — note it for an electrician or a supervised job.',
        ],
        callPro: 'Call a licensed electrician if no switch controls it; a half-dead receptacle can also mean a failed internal connection.',
      },
      'result-protection-tripped': {
        kind: 'result',
        title: 'A GFCI or breaker had tripped',
        severity: 'info',
        causes: [
          'A ground fault or overload event tripped the protection',
          'Moisture or a faulty appliance downstream of the GFCI',
        ],
        nextSteps: [
          'Note what was plugged in when it tripped, especially anything with a motor or heating element.',
          'Label the protected receptacles so the next person finds the reset quickly.',
          'If it trips again with nothing plugged in, treat it as a fault, not a nuisance.',
        ],
        callPro: 'Call a licensed electrician if it keeps tripping without an obvious cause.',
      },
      'result-gfci-no-power': {
        kind: 'result',
        title: 'GFCI will not reset: no power in, a fault, or a failed device',
        severity: 'caution',
        causes: [
          'No incoming power: tripped breaker or an open connection upstream',
          'A ground fault still present on the LOAD side',
          'The GFCI itself has failed (they do, especially older ones outdoors)',
          'LINE and LOAD reversed on a recent installation',
        ],
        nextSteps: [
          'Unplug everything downstream and try resetting once more.',
          'Check the breaker for that circuit.',
          'Do not bypass the GFCI to get power back — the protection is there for a reason.',
        ],
        callPro: 'Call a licensed electrician if it will not reset with loads unplugged and the breaker on. Testing LINE voltage and replacing the device means de-energized, verified work.',
      },
      'result-fault': {
        kind: 'result',
        title: 'Breaker trips again — active fault',
        severity: 'danger',
        causes: [
          'Short circuit or ground fault in wiring, a device, or something plugged in',
          'Damaged cable from a screw, nail, or rodent',
        ],
        nextSteps: [
          'Leave the breaker OFF and unplug everything on the circuit.',
          'Do not keep resetting it.',
        ],
        callPro: 'Call a licensed electrician. An instantly re-tripping breaker is a fault to be located, not reset away.',
      },
      'result-open-connection': {
        kind: 'result',
        title: 'Likely an open connection upstream',
        severity: 'caution',
        causes: [
          'A failed backstab connection at this or an upstream receptacle',
          'A loose splice or terminal that finally let go',
          'A failed receptacle interrupting feed-through power to the rest',
        ],
        nextSteps: [
          'Note which receptacles are dead and which work — the fault is usually at the last working or first dead device.',
          'Opening boxes to inspect means de-energizing, verifying dead with live-dead-live, and checking connections — supervised work for an apprentice.',
          'Pigtailing connections during repair keeps one failed device from killing the run.',
        ],
        callPro: 'Call a licensed electrician if you are not trained and equipped to open boxes safely, or if you find heat damage, brittle insulation, or aluminum wiring.',
      },
    },
    relatedProcedures: ['replace-receptacle', 'install-gfci-receptacle', 'test-circuit-multimeter'],
    relatedTerms: ['receptacle', 'gfci', 'breaker', 'pigtail', 'splice'],
    keywords: 'no power outlet dead gfci reset open connection backstab',
    lastReviewed: REVIEWED,
  },
  {
    id: 'dead-half-circuit',
    title: 'Half the House (or Half a Circuit) Is Dead',
    summary:
      'A whole section out at once points upstream: one breaker, one GFCI, a lost leg, or a lost neutral. The bright-and-dim test separates them.',
    symptom: 'Many receptacles or rooms dead at once, or exactly half the house without power.',
    root: 'danger-signs',
    nodes: {
      'danger-signs': {
        kind: 'question',
        prompt: 'Any burning smell, buzzing, heat at the panel, or sparks anywhere?',
        options: [
          { label: 'Yes', next: 'result-danger' },
          { label: 'No', next: 'scope' },
        ],
      },
      scope: {
        kind: 'question',
        prompt: 'How much is out?',
        help: 'Check several rooms, and note whether 240 V loads (dryer, range, AC) run at all.',
        options: [
          { label: 'One room or one circuit worth of outlets', next: 'protection-check' },
          { label: 'Several rooms, or about half the house', next: 'bright-and-dim' },
        ],
      },
      'protection-check': {
        kind: 'question',
        prompt: 'Check for a tripped breaker and any GFCI that could feed the area (bathroom, garage, outdoors). Reset once. What happens?',
        options: [
          { label: 'Power came back and holds', next: 'result-protection-tripped' },
          { label: 'Breaker trips again, or nothing was tripped', next: 'result-open-or-fault' },
        ],
      },
      'bright-and-dim': {
        kind: 'question',
        prompt: 'Do some lights get brighter while others dim, especially when a big load starts?',
        help: 'This bright-and-dim pattern is the signature of a failing neutral connection. Do not ignore it.',
        options: [
          { label: 'Yes — bright and dim together', next: 'result-lost-neutral' },
          { label: 'No — things are simply on or off', next: 'neighbors' },
        ],
      },
      neighbors: {
        kind: 'question',
        prompt: 'Are neighbors affected too, or was there a storm, a fallen branch, or recent utility work?',
        options: [
          { label: 'Yes, neighbors or storm damage', next: 'result-utility' },
          { label: 'No, just this house', next: 'result-lost-leg' },
        ],
      },
      'result-danger': {
        kind: 'result',
        title: 'Stop — possible service or panel fault',
        severity: 'danger',
        causes: [
          'Arcing or overheating at service or panel connections',
          'A failing main breaker or bus connection',
        ],
        nextSteps: [
          'Keep people away from the panel; do not touch equipment that is hot, buzzing, or sparking.',
          'If there is fire or smoke, get out and call 911.',
          'Call the utility emergency line if the service drop or meter area is involved.',
        ],
        callPro: 'Call a licensed electrician and, if the meter or service drop is involved, the utility. Service equipment is never apprentice work.',
      },
      'result-protection-tripped': {
        kind: 'result',
        title: 'A breaker or GFCI had tripped',
        severity: 'info',
        causes: [
          'Overload or ground fault on that circuit',
          'One GFCI protecting a larger area than expected',
        ],
        nextSteps: [
          'Note what was running and label the panel directory and GFCI locations.',
          'If it trips again without a clear cause, treat it as a fault.',
        ],
        callPro: 'Call a licensed electrician if tripping repeats unexplained.',
      },
      'result-open-or-fault': {
        kind: 'result',
        title: 'Open connection or active fault on one circuit',
        severity: 'caution',
        causes: [
          'Failed splice or device connection interrupting the run',
          'Short or ground fault keeping the breaker tripped',
          'A failed breaker (less common than a wiring fault)',
        ],
        nextSteps: [
          'Leave the breaker off if it re-trips instantly.',
          'Map exactly what is dead — the boundary between working and dead points at the fault location.',
          'Box-opening diagnosis is de-energized, verified, supervised work.',
        ],
        callPro: 'Call a licensed electrician if the breaker re-trips or you cannot locate the break in the run.',
      },
      'result-lost-neutral': {
        kind: 'result',
        title: 'Suspected lost or failing neutral — urgent',
        severity: 'danger',
        causes: [
          'Loose or corroded neutral connection at the service, meter, or panel',
          'Damaged service neutral conductor',
          'Open shared neutral on a multiwire branch circuit',
        ],
        nextSteps: [
          'Turn off or unplug sensitive electronics — voltages can swing well above 120 V and destroy equipment.',
          'Avoid running large 120 V loads until it is fixed.',
          'Call the utility first; the fault is often on their side of the meter and they check it free.',
        ],
        callPro: 'Call the utility emergency line now, and a licensed electrician if the utility clears their side. Do not open the panel to hunt for it yourself.',
      },
      'result-utility': {
        kind: 'result',
        title: 'Likely a utility-side problem',
        severity: 'caution',
        causes: [
          'One leg of the utility supply lost (half the house dead, 240 V loads not running)',
          'Storm or tree damage to the service drop',
          'Transformer or connection failure affecting several homes',
        ],
        nextSteps: [
          'Report the outage to the utility and mention that half the house has power — that detail helps them.',
          'Stay clear of any downed lines; assume they are energized.',
          'Unplug sensitive electronics until power is stable.',
        ],
        callPro: 'The utility owns this repair. Call an electrician only if the utility confirms full voltage at the meter and the problem persists.',
      },
      'result-lost-leg': {
        kind: 'result',
        title: 'One leg lost inside the house service or panel',
        severity: 'danger',
        causes: [
          'Failed main breaker pole or a loose service lug',
          'Damaged service conductor or meter connection on the house side',
          'A tripped or failed feeder breaker feeding a subpanel',
        ],
        nextSteps: [
          'Check whether a subpanel feeder breaker has tripped — that much you can see without opening anything.',
          'Call the utility to verify both legs at the meter; then an electrician if their side is good.',
          'Do not remove the panel cover to test lugs — that is qualified work with arc-flash PPE.',
        ],
        callPro: 'Call the utility first, then a licensed electrician. Half-house outages live in service equipment, which can deliver enormous fault current.',
      },
    },
    relatedProcedures: ['label-panel-circuit', 'test-circuit-multimeter'],
    relatedTerms: ['neutral', 'main-breaker', 'panelboard', 'feeder', 'subpanel', 'voltage'],
    keywords: 'half house dead lost leg lost neutral bright dim service',
    lastReviewed: REVIEWED,
  },
  {
    id: 'gfci-wont-reset',
    title: 'GFCI Will Not Reset',
    summary:
      'A GFCI that refuses to reset is reporting something: no power, a real ground fault, moisture, or its own failure.',
    symptom: 'GFCI receptacle tripped and will not reset, or reset pops back out.',
    root: 'danger-signs',
    nodes: {
      'danger-signs': {
        kind: 'question',
        prompt: 'Is the GFCI or anything plugged into it hot, scorched, wet, or smelling burnt?',
        options: [
          { label: 'Yes', next: 'result-danger' },
          { label: 'No, it looks normal', next: 'power-elsewhere' },
        ],
      },
      'power-elsewhere': {
        kind: 'question',
        prompt: 'Do other things on the same circuit (lights or receptacles not fed through this GFCI) have power?',
        options: [
          { label: 'No — the whole circuit is dead', next: 'result-no-line-power' },
          { label: 'Yes — only the GFCI and what it feeds are dead', next: 'unplug-downstream' },
          { label: 'Not sure what shares the circuit', next: 'unplug-downstream' },
        ],
      },
      'unplug-downstream': {
        kind: 'question',
        prompt: 'Unplug everything from the GFCI face and from every receptacle it might protect downstream. Press RESET firmly. Does it hold?',
        help: 'Downstream receptacles are often the ones in the same bathroom, garage, or outdoor run — unplug all of them.',
        options: [
          { label: 'Yes, it resets and holds with everything unplugged', next: 'result-downstream-fault' },
          { label: 'No, it still will not reset', next: 'moisture-check' },
        ],
      },
      'moisture-check': {
        kind: 'question',
        prompt: 'Is this GFCI outdoors, in a bathroom, garage, or anywhere moisture, recent rain, or a sprinkler could reach it or its downstream boxes?',
        options: [
          { label: 'Yes, moisture is plausible', next: 'result-moisture' },
          { label: 'No, it is dry and indoors', next: 'result-failed-or-miswired' },
        ],
      },
      'result-danger': {
        kind: 'result',
        title: 'Stop — damaged or wet device',
        severity: 'danger',
        causes: [
          'Overheating connection or failed device',
          'Water inside the box or device',
        ],
        nextSteps: [
          'Turn the circuit breaker OFF and leave it off.',
          'Do not keep pressing RESET on a hot, scorched, or wet device.',
          'If there is smoke or fire, get out and call 911.',
        ],
        callPro: 'Call a licensed electrician to inspect and replace the device and check the box wiring.',
      },
      'result-no-line-power': {
        kind: 'result',
        title: 'No power reaching the GFCI',
        severity: 'caution',
        causes: [
          'Tripped breaker for the circuit',
          'An upstream GFCI that has tripped and feeds this one',
          'An open connection between the panel and this device',
        ],
        nextSteps: [
          'Check the panel for a tripped breaker and reset it once, fully OFF then ON.',
          'Check other GFCIs in the house — bathrooms, garage, outdoors — and reset any that tripped.',
          'If the breaker re-trips instantly, leave it off; that is a fault, not a reset problem.',
        ],
        callPro: 'Call a licensed electrician if the breaker is on, no upstream GFCI is tripped, and the device still has no power.',
      },
      'result-downstream-fault': {
        kind: 'result',
        title: 'A plugged-in load has a ground fault',
        severity: 'caution',
        causes: [
          'Appliance leaking current to ground (heating elements and motors are common as they age)',
          'Damaged cord or a wet appliance',
          'Cumulative small leakage from several devices adding past the trip threshold',
        ],
        nextSteps: [
          'Plug items back in one at a time, resetting between each, to find the one that trips it.',
          'Retire or repair the offending appliance — do not move it to a non-GFCI receptacle to stop the tripping.',
          'The GFCI just did its job; believe it.',
        ],
        callPro: 'Call an appliance technician for the faulty item, or an electrician if tripping happens with simple loads that work fine elsewhere.',
      },
      'result-moisture': {
        kind: 'result',
        title: 'Moisture in a device or box',
        severity: 'caution',
        causes: [
          'Rain or sprinkler water in an outdoor box with a failed cover or gasket',
          'Condensation or a plumbing leak reaching a bathroom or garage box',
          'A downstream outdoor receptacle with water inside',
        ],
        nextSteps: [
          'Leave the circuit off until things dry out; do not open wet boxes.',
          'Check that outdoor covers are in-use (while-in-use) types and close properly.',
          'If it resets after drying, still have the boxes inspected — corrosion keeps causing trips.',
        ],
        callPro: 'Call a licensed electrician to open, dry, and inspect the boxes and replace any corroded device. Water plus electricity is not a DIY diagnosis.',
      },
      'result-failed-or-miswired': {
        kind: 'result',
        title: 'Failed GFCI, or LINE/LOAD miswired',
        severity: 'caution',
        causes: [
          'The GFCI has reached end of life — self-test models lock out when they fail',
          'LINE and LOAD reversed on a recent installation; many modern GFCIs then refuse to reset',
          'A ground fault in the fixed wiring on the LOAD side',
          'Shared or crossed neutrals downstream',
        ],
        nextSteps: [
          'Note the age of the device; GFCIs commonly need replacement after years of service, sooner outdoors.',
          'If it was just installed, suspect LINE/LOAD reversal first.',
          'Replacement means de-energizing, verifying dead with live-dead-live, and following the device instructions exactly.',
        ],
        callPro: 'Call a licensed electrician if you are not trained to replace devices, or if a new GFCI also will not reset — that points to a wiring fault.',
      },
    },
    relatedProcedures: ['install-gfci-receptacle', 'test-circuit-multimeter'],
    relatedTerms: ['gfci', 'ground-fault', 'receptacle', 'branch-circuit'],
    keywords: 'gfci reset pops out ground fault moisture downstream load',
    lastReviewed: REVIEWED,
  },
  {
    id: 'lights-flicker',
    title: 'Lights Flicker',
    summary:
      'Scope is everything: one fixture, one circuit, or the whole house each point to a different cause — and a different urgency.',
    symptom: 'Lights flicker, dim, or pulse, once in a while or constantly.',
    root: 'danger-signs',
    nodes: {
      'danger-signs': {
        kind: 'question',
        prompt: 'Is there buzzing, sizzling, a burning smell, heat at a switch or the panel, or visible sparking?',
        options: [
          { label: 'Yes', next: 'result-danger' },
          { label: 'No', next: 'scope' },
        ],
      },
      scope: {
        kind: 'question',
        prompt: 'How widespread is the flicker?',
        options: [
          { label: 'One fixture or one bulb', next: 'bulb-and-dimmer' },
          { label: 'Several lights on what seems to be one circuit', next: 'load-correlation' },
          { label: 'Lights all over the house', next: 'bright-and-dim' },
        ],
      },
      'bulb-and-dimmer': {
        kind: 'question',
        prompt: 'Is it an LED bulb, possibly on an older dimmer, or a bulb that might be loose in its socket?',
        help: 'With the light off and cool, a bulb should be snug. LED and dimmer compatibility is a very common flicker cause.',
        options: [
          { label: 'Yes — LED, dimmer, or possibly loose bulb', next: 'result-bulb-dimmer' },
          { label: 'No — plain bulb, plain switch, still flickers', next: 'result-loose-connection' },
        ],
      },
      'load-correlation': {
        kind: 'question',
        prompt: 'Does the flicker happen when a motor starts — fridge, furnace, AC, washer, vacuum?',
        options: [
          { label: 'Yes, a brief dip when something starts', next: 'result-voltage-drop' },
          { label: 'No, it flickers on its own', next: 'result-loose-connection' },
        ],
      },
      'bright-and-dim': {
        kind: 'question',
        prompt: 'Do some lights get brighter while others dim, especially when big loads run?',
        options: [
          { label: 'Yes — bright and dim together', next: 'result-lost-neutral' },
          { label: 'No — everything dims or flickers together', next: 'neighbors' },
        ],
      },
      neighbors: {
        kind: 'question',
        prompt: 'Do neighbors see the same flicker, or did it start after a storm or utility work?',
        options: [
          { label: 'Yes, or I have not asked yet', next: 'result-utility-or-service' },
          { label: 'No, neighbors are fine', next: 'result-utility-or-service' },
        ],
      },
      'result-danger': {
        kind: 'result',
        title: 'Stop — arcing or overheating',
        severity: 'danger',
        causes: [
          'A loose connection arcing under load',
          'A failing switch, dimmer, or panel connection overheating',
        ],
        nextSteps: [
          'Turn the affected circuit OFF at the breaker and leave it off.',
          'Do not use a switch or receptacle that buzzes, sizzles, or feels hot.',
          'If there is smoke or fire, get out and call 911.',
        ],
        callPro: 'Call a licensed electrician promptly. Arcing connections are a leading cause of electrical fires.',
      },
      'result-bulb-dimmer': {
        kind: 'result',
        title: 'Bulb, dimmer compatibility, or loose bulb',
        severity: 'info',
        causes: [
          'LED bulb not rated for the dimmer, or dimmer not rated for LED loads',
          'Bulb loose in the socket, or a failing LED driver',
          'A dimmer near its minimum load with a single small LED',
        ],
        nextSteps: [
          'With power off and the bulb cool, snug the bulb in its socket.',
          'Swap in a known-good bulb; if the flicker follows the bulb, replace it.',
          'Match dimmer and bulb compatibility lists from the manufacturers, and set the dimmer low-end trim if it has one.',
        ],
        callPro: 'Call a licensed electrician if flicker continues with a plain bulb on a plain switch — that moves suspicion to the wiring.',
      },
      'result-loose-connection': {
        kind: 'result',
        title: 'Loose connection on the circuit',
        severity: 'caution',
        causes: [
          'Loose terminal, splice, or backstab connection that makes and breaks with heat or vibration',
          'A worn switch or receptacle with weak contacts',
          'A fixture connection loosened by heat cycling',
        ],
        nextSteps: [
          'Note which lights and receptacles are affected — that maps the circuit and the likely fault area.',
          'Finding it means de-energized inspection of boxes on that circuit: supervised, verified work.',
          'Do not ignore it; a connection that flickers is a connection that arcs and heats.',
        ],
        callPro: 'Call a licensed electrician if you are not trained to open boxes, or if any device shows heat or discoloration.',
      },
      'result-voltage-drop': {
        kind: 'result',
        title: 'Voltage dip when a motor starts',
        severity: 'info',
        causes: [
          'Motor inrush current briefly pulling voltage down on a shared or long circuit',
          'An undersized or very long feeder or branch circuit',
          'A motor that is struggling to start and drawing excess current',
        ],
        nextSteps: [
          'A brief, slight dip on motor start can be normal; deep or long dips are not.',
          'Note which motor causes it and whether it is getting worse.',
          'A dedicated circuit for the motor load often resolves it.',
        ],
        callPro: 'Call a licensed electrician if dips are deep, lights nearly go out, or the motor hums and struggles — that can mean a failing motor or a weak connection.',
      },
      'result-lost-neutral': {
        kind: 'result',
        title: 'Suspected failing neutral — urgent',
        severity: 'danger',
        causes: [
          'Loose or corroded neutral at the service, meter, or panel',
          'Damaged service neutral conductor',
        ],
        nextSteps: [
          'Turn off or unplug sensitive electronics; voltage can swing well above 120 V.',
          'Call the utility first — the fault is often on their side and they check free.',
          'Avoid large 120 V loads until it is resolved.',
        ],
        callPro: 'Call the utility emergency line now, then a licensed electrician if their side checks out. Do not open the panel to investigate.',
      },
      'result-utility-or-service': {
        kind: 'result',
        title: 'Whole-house flicker: utility or service connections',
        severity: 'caution',
        causes: [
          'Loose utility connections at the pole, transformer, or meter',
          'Loose service lugs or a failing main breaker on the house side',
          'Utility voltage regulation issues affecting the street',
        ],
        nextSteps: [
          'Call the utility and report whole-house flicker; ask them to check their connections and voltage.',
          'Ask neighbors — shared flicker points at the utility.',
          'Log dates and times; a pattern helps both the utility and an electrician.',
        ],
        callPro: 'If the utility confirms good voltage at the meter and flicker continues, call a licensed electrician to check the house-side service equipment with proper PPE.',
      },
    },
    relatedProcedures: ['test-circuit-multimeter', 'label-panel-circuit'],
    relatedTerms: ['voltage', 'neutral', 'dimmer', 'panelboard', 'main-breaker', 'arc-flash'],
    keywords: 'flicker dim led dimmer loose connection neutral utility',
    lastReviewed: REVIEWED,
  },
];

export const METER_GUIDES: Article[] = [
  {
    id: 'multimeter-guide',
    title: 'Multimeter Guide: What It Can and Cannot Prove',
    section: 'grounded',
    summary:
      'The multimeter is the tool that actually proves a circuit dead — if it is rated for the job, set correctly, and proven before and after.',
    body: `A digital multimeter measures voltage, resistance and continuity, and sometimes current and capacitance. For an apprentice, its most important job is answering one question with confidence: **is this circuit actually dead?** Everything else is diagnostics; that one is safety.

## CAT ratings: the number that keeps you alive

Meters and test leads carry a **CAT rating** (CAT I through CAT IV, with a voltage such as 600 V or 1000 V). The category describes how much transient energy — the spike from a fault or lightning event — the meter can survive at that point in the system. Roughly: CAT II is receptacle-level work, CAT III is distribution equipment like panels and feeders, and CAT IV is the service entrance and utility side. The closer to the source, the higher the category you need. For panel work, electricians commonly use a CAT III 600 V or better meter with matching rated leads — follow your employer's requirements and the meter manual, and never use a meter with damaged leads, cracked case, or a rating below the location. A cheap unrated meter can fail explosively on a fault; the rating is not marketing.

## Live-dead-live: prove the meter, then prove the circuit

Before trusting a zero reading, prove the meter works on a known live source, test the circuit, then prove the meter again on the known source. That is **live-dead-live**, and it catches a dead meter battery, a blown internal fuse, or leads in the wrong jacks — all of which can show a reassuring zero on a live circuit. Test every conductor combination: hot to neutral, hot to ground, neutral to ground. A single test can miss a backfeed or an open neutral.

## What it cannot prove, and the traps

- **Ghost voltage:** a high-impedance digital meter can display tens of volts on a disconnected wire that runs alongside live wires, coupled capacitively. The wire cannot deliver meaningful current, but the reading looks scary — or worse, trains you to ignore readings. A low-impedance (LoZ) mode or a solenoid-style tester collapses ghost voltage. If you cannot explain a reading, treat the circuit as live and get help.
- **Continuity and resistance** are only valid on de-energized circuits. Measuring ohms on a live circuit can damage the meter and hurt you. Verify dead first.
- **Current jacks:** measuring voltage with the leads in the current jack creates a near short circuit. Check lead placement every single time.
- A voltage reading tells you the potential at that moment, between those two points. It does not prove the circuit cannot be re-energized by someone else — that is what lockout/tagout is for.

Used with the right rating, the right setting, and live-dead-live, the multimeter is the most trustworthy tool you own. Used casually, it is a false sense of security with a display.`,
    tags: ['testing', 'safety', 'meters'],
    difficulty: 'apprentice',
    necEdition: '2023',
    lastReviewed: REVIEWED,
    relatedTerms: ['multimeter', 'live-dead-live', 'voltage', 'continuity', 'loto', 'ppe'],
  },
  {
    id: 'non-contact-tester-guide',
    title: 'Non-Contact Tester Guide: A Warning Tool, Not Proof',
    section: 'grounded',
    summary:
      'The beeping pen is great for a quick "is something live here" check — and it can never prove a circuit is dead.',
    body: `A non-contact voltage tester (NCVT) — the pen that lights up and beeps near a live wire — detects the electric field around an energized conductor through its insulation. It is fast, it needs no exposed metal, and every electrician carries one. It is also the most over-trusted tool in the trade.

## What it is good for

Quick screening: Is this cable live before I cut it? Which of these wires is the hot? Did that breaker actually kill this box, as a first indication before real testing? For those jobs it is excellent, and using it as a habit — test before you touch — prevents injuries.

## What it cannot prove

An NCVT **cannot prove a circuit is dead.** Silence from the pen is not evidence of safety, because the tester can fail to respond when:

- The battery is weak or dead (test it on a known live source before and after, every time).
- The conductor is shielded, inside metal conduit or a metal box, or buried under other cables — the field does not reach the tip.
- The voltage is DC, which most NCVTs do not detect at all.
- The wire is a neutral or ground carrying fault or neutral current — no field, still dangerous.
- You are holding it wrong, wearing thick gloves, or standing on an insulating surface that weakens the capacitive path the tester relies on.
- The voltage is below the tester's threshold, or the tester is set to a high range.

The opposite failure happens too: **ghost voltage** and capacitive coupling can make the pen beep on a genuinely dead wire that runs beside live ones. So the NCVT can cry wolf and can stay silent — both directions are unreliable as proof.

## How to use it like a professional

Use the NCVT as the first look, never the last word. Test it on a known live source, screen the work area, and if there is any doubt — or before your hands go on conductors — confirm with a properly rated multimeter using live-dead-live. If the pen beeps and the meter says zero, stop and figure out why before proceeding; unexplained disagreement between instruments means treat it as live. Buy a listed tester from a reputable maker, keep its batteries fresh, and replace it if the tip is damaged. The pen warns; the meter proves.`,
    tags: ['testing', 'safety', 'meters'],
    difficulty: 'apprentice',
    necEdition: '2023',
    lastReviewed: REVIEWED,
    relatedTerms: ['non-contact-tester', 'live-dead-live', 'multimeter', 'voltage', 'loto'],
  },
  {
    id: 'clamp-meter-guide',
    title: 'Clamp Meter Guide: Measuring Current Without Breaking the Circuit',
    section: 'grounded',
    summary:
      'Clamp around one conductor and read the amps. Perfect for load checks and overload diagnosis — useless clamped around a whole cable.',
    body: `A clamp meter measures current by sensing the magnetic field around a conductor, so you never have to disconnect anything or put the meter in series with the load. For diagnosing a tripping breaker or checking whether a circuit is overloaded, it is the right tool: clamp the hot conductor, run the load, read the amps, compare with the breaker size.

## The one rule: clamp a single conductor

Current flowing out on the hot and back on the neutral creates magnetic fields that cancel. Clamp around a whole cable or cord and you will read near zero no matter how much load is running — the classic beginner result. You must clamp **one** conductor: the hot alone, or the neutral alone (they carry the same current in a normal two-wire circuit). That usually means clamping a single wire inside a panel or junction box, or using a line splitter accessory at a receptacle. Opening a panel to clamp conductors is qualified work with the right PPE and training — as an apprentice, that happens under supervision, and never by reaching into a live panel casually.

## Getting a reading you can trust

- **Center the conductor** in the jaws and close them fully; off-center or dirty jaws skew the reading.
- **AC vs DC:** standard clamp meters read AC only. DC current needs a Hall-effect clamp marked for DC. Clamping a DC conductor with an AC-only clamp reads nothing useful.
- **Inrush mode**, if your meter has it, captures motor starting current — helpful when a breaker trips the instant a motor starts.
- **Small currents** are hard: a basic clamp may not resolve the milliamps of leakage that trip a GFCI. Leakage clamp meters exist for that, with much finer resolution.
- **CAT rating still applies.** The clamp does not isolate you from the equipment category — use a meter rated for the location, like any other meter.

## What it tells you in diagnosis

Clamp readings turn arguments into arithmetic. A microwave drawing 12.5 A plus a toaster at 9 A on a 20 A circuit is an overload, full stop — no fault hunting required. A circuit tripping at a measured 8 A on a 20 A breaker points elsewhere: a loose connection heating the breaker, a weakening breaker, or an intermittent fault. Clamping the neutral of a multiwire circuit, or comparing hot and neutral readings, can reveal shared-neutral and leakage problems. Like every meter, it answers the question you ask it — clamp the right conductor, in the right mode, and it rarely lies.`,
    tags: ['testing', 'diagnosis', 'meters'],
    difficulty: 'apprentice',
    necEdition: '2023',
    lastReviewed: REVIEWED,
    relatedTerms: ['clamp-meter', 'current', 'overcurrent', 'breaker', 'multimeter', 'phase'],
  },
];

export const PPE_ARTICLE: Article = {
  id: 'ppe-arc-flash-basics',
  title: 'PPE and Arc Flash Basics for Apprentices',
  section: 'grounded',
  summary:
    'Shock and arc flash are different hazards with different protection. The goal is always de-energized work; PPE is the last line, not the plan.',
  body: `Electricity can hurt you two different ways, and confusing them leads to wearing the wrong protection. **Shock** is current passing through your body — it stops hearts and burns tissue along its path. **Arc flash** is an explosive release of energy when current jumps through air between conductors or to ground: a fireball of superheated air and molten metal that can burn you severely from feet away, without you ever touching anything live. The blast pressure and flying debris are hazards of their own. A pair of insulated gloves does nothing against an arc flash to your face; a face shield does nothing against shock through your hands. You need to know which hazard you face and dress for both.

## The goal: an electrically safe work condition

The safest job is a de-energized one. The industry standard approach (NFPA 70E) is to establish an **electrically safe work condition**: identify every source, disconnect them, lock and tag them, verify absence of voltage with a properly rated tester proven live-dead-live, and apply grounds where needed. Work on energized equipment is the exception, justified only when de-energizing creates a greater hazard or is genuinely infeasible — not because it is faster or the customer prefers it. As an apprentice, if a task seems to require working live, that is a question for your journeyman, not a decision you make alone.

## PPE categories, in plain English

NFPA 70E groups arc-flash PPE into categories based on the calculated or table-estimated incident energy at a working distance. Higher category means more arc-rated clothing coverage, face and head protection, and hearing protection; shock protection (voltage-rated gloves with leather protectors, insulated tools) is selected separately based on the voltage. This article deliberately does not reproduce the category table: the correct category for a task depends on the equipment, the available fault current, clearing time, and working distance, and it must come from your employer's electrical safety program, the equipment arc-flash label, or a qualified person's assessment — not from a handbook app. What you should take away is the concept: **the label on the equipment and your employer's program tell you what to wear, and if you do not know, you ask before you open anything.**

## Everyday apprentice guidance

- Wear safety glasses on site, always; arc-rated clothing and face protection when the task and label call for it.
- No jewelry, watches, or loose clothing around energized equipment; use insulated tools where required.
- Check voltage-rated gloves for damage and test dates before use; damaged PPE is no PPE.
- Respect boundaries: only qualified persons work within the limited approach boundary of exposed energized parts, and apprentices work within their training and supervision.
- The NEC requires working space and clear access in front of panels (NEC 110.26) partly so you can work — and retreat — safely. Keep it clear.
- If a job feels beyond your training, stop and ask. Every experienced electrician would rather answer a question than attend an incident investigation.

PPE is the last line of defense, after de-energizing, planning, and supervision. Treat it that way and it will rarely be tested.`,
  tags: ['safety', 'ppe', 'arc-flash'],
  difficulty: 'apprentice',
  necEdition: '2023',
  lastReviewed: REVIEWED,
  relatedTerms: ['ppe', 'arc-flash', 'loto', 'live-dead-live', 'working-clearance', 'panelboard'],
};

/**
 * Lockout/tagout checklist — plain-English summary of the standard sequence
 * (see OSHA 1910.147 and NFPA 70E for the full requirements). Follow your
 * employer's written program; it governs.
 */
export const LOTO_STEPS: { id: string; label: string; note?: string }[] = [
  {
    id: 'identify-sources',
    label: 'Identify every energy source',
    note: 'Electrical feeds (including backfeeds and second panels), plus stored energy: capacitors, batteries, UPS, springs, pressure, gravity.',
  },
  {
    id: 'notify-affected',
    label: 'Notify everyone affected',
    note: 'Tell the people who use the equipment and anyone nearby that it is being locked out and why.',
  },
  {
    id: 'shut-down-normally',
    label: 'Shut the equipment down normally',
    note: 'Use the normal stop controls first — do not just yank the disconnect under load unless it is rated for it.',
  },
  {
    id: 'isolate-sources',
    label: 'Isolate each source',
    note: 'Open disconnects and breakers for every feed you identified. A single switch may not kill everything.',
  },
  {
    id: 'apply-locks-tags',
    label: 'Apply your lock and tag',
    note: 'Your lock, your key. Each person working applies their own lock; a tag alone is weaker than a lock.',
  },
  {
    id: 'release-stored-energy',
    label: 'Release or restrain stored energy',
    note: 'Discharge capacitors, bleed pressure, block anything that can fall or move.',
  },
  {
    id: 'verify-absence',
    label: 'Verify absence of voltage (live-dead-live)',
    note: 'Prove your tester on a known live source, test every conductor combination, then prove the tester again.',
  },
  {
    id: 'try-start',
    label: 'Try the controls, then return them to OFF',
    note: 'Attempt a normal start to confirm isolation, then put controls back to off so nothing restarts unexpectedly.',
  },
  {
    id: 'work-and-communicate',
    label: 'Do the work; keep the lock on',
    note: 'If the job spans shifts or people, follow your employer program for lock transfer — never remove another person lock.',
  },
  {
    id: 'restore-safely',
    label: 'Restore in order and notify',
    note: 'Inspect the work, replace covers, account for people and tools, remove only your own lock and tag, re-energize, and tell everyone affected.',
  },
];
