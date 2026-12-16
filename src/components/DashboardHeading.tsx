export function DashboardHeading() {
  return (
    <section className="page-heading">
      <div className="eyebrow">
        <span>
          {new Intl.DateTimeFormat('en-IN', {
            weekday: 'long',
            month: 'long',
            day: '2-digit',
            year: 'numeric',
          })
            .format(new Date())
            .toUpperCase()}
        </span>
        <span className="eyebrow-line" /> <span>FRONT DESK</span>
      </div>
      <h1>
        Good evening, Archie! <span className="wave">✳</span>
      </h1>
      <p>Here's what's happening at your workplace today.</p>
    </section>
  );
}
