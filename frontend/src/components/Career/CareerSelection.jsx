
import "./CareerSelection.css";

function CareerSelection({ onSelectCareer, onBack }) {
  return (
    <section className="career-section">
      <p className="eyebrow">YOUR NEXT CHAPTER</p>

      <h1>Ready to land your next role?</h1>

      <p className="description">
        Your career. Your preparation. Your pace.
      </p>

      <h2>What are you preparing for?</h2>

      <div className="career-grid">
        {[
          ["🎓", "Fresher", "Start your career"],
          ["💼", "Experienced", "Switch or grow"],
          ["💻", "Tech Roles", "Coding and technical interviews"],
          ["📊", "Non-Tech Roles", "Business and other careers"],
        ].map(([icon, title, description]) => (
          <button
            key={title}
            type="button"
            className="career-card"
            onClick={() => onSelectCareer(title)}
          >
            <span>{icon}</span>
            <h3>{title}</h3>
            <p>{description}</p>
          </button>
        ))}
      </div>

      <button
        type="button"
        className="text-button"
        onClick={onBack}
      >
        ← Back to Login
      </button>
    </section>
  );
}

export default CareerSelection;
