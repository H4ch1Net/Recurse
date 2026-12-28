import Modal from './Modal'

const GROUPS = [
  {
    title: 'Anywhere',
    keys: [
      ['T', 'Go to today’s mission'],
      ['D', 'Start a set of drills'],
      ['X', 'Go to Train'],
      ['P', 'Go to Paths'],
      ['C', 'Go to Career'],
      ['L', 'Search every topic'],
      ['G', 'Open the glossary'],
      ['S', 'Go to Progress'],
      [',', 'Open Settings'],
      ['?', 'Show this list']
    ]
  },
  {
    title: 'Mission and library',
    keys: [
      ['R', 'Start the next mission step'],
      ['/', 'Search the library']
    ]
  },
  {
    title: 'Drills and quick lessons',
    keys: [
      ['1 to 9', 'Pick an answer, a line or a block'],
      ['A to D', 'Pick an answer in a quick lesson'],
      ['Enter', 'Run it, or go on']
    ]
  },
  {
    title: 'While studying',
    keys: [
      ['A to F', 'Choose an answer (toggle for select-all)'],
      ['1 to 9', 'Place the next step in an order question'],
      ['Enter', 'Submit, reveal, or continue'],
      ['1 to 4', 'Rate recall after answering: Again, Hard, Good, Easy'],
      ['E', 'Show the lesson excerpt'],
      ['Z or Ctrl+Z', 'Undo the last answer'],
      ['Esc', 'Leave the session']
    ]
  }
]

export default function ShortcutsDialog({ onClose }) {
  return (
    <Modal title="Keyboard shortcuts" onClose={onClose}>
      <div className="stack">
        {GROUPS.map((group) => (
          <section key={group.title}>
            <div className="eyebrow">{group.title}</div>
            <div className="list">
              {group.keys.map(([key, label]) => (
                <div key={key} className="list-row">
                  <span className="grow">{label}</span>
                  <span className="kbd">{key}</span>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </Modal>
  )
}
