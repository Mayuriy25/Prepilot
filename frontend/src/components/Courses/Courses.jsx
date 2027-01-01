import { useState } from "react";
import "./Courses.css";

function Courses({ onBack }) {
  const [courses, setCourses] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "JavaScript",
    level: "Beginner",
    visibility: "private",
  });

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function handleCreateCourse(event) {
    event.preventDefault();

    const newCourse = {
      id: Date.now(),
      ...formData,
    };

    setCourses((previous) => [...previous, newCourse]);

    setFormData({
      title: "",
      description: "",
      category: "JavaScript",
      level: "Beginner",
      visibility: "private",
    });

    setShowForm(false);
  }

  function handleDeleteCourse(courseId) {
    setCourses((previous) =>
      previous.filter((course) => course.id !== courseId),
    );
  }

  return (
    <section className="courses-section">
      {selectedCourse ? (
        <div className="course-details">
          <button
            type="button"
            className="text-button"
            onClick={() => setSelectedCourse(null)}
          >
            ← Back to Courses
          </button>

          <h1>{selectedCourse.title}</h1>
          <p>{selectedCourse.description}</p>

          <p>Category: {selectedCourse.category}</p>
          <p>Difficulty: {selectedCourse.level}</p>
          <p>Visibility: {selectedCourse.visibility}</p>
        </div>
      ) : (
        <>
          <p className="eyebrow">LEARN AND GROW</p>

          <div className="courses-header">
            <div>
              <h1>My Courses 📚</h1>
              <p className="description">
                Create your own learning path and prepare at your pace.
              </p>
            </div>

            <button
              type="button"
              className="primary-button"
              onClick={() => setShowForm((previous) => !previous)}
            >
              {showForm ? "Close" : "+ Create Course"}
            </button>
          </div>

          {showForm && (
            <form className="course-form" onSubmit={handleCreateCourse}>
              <h2>Create a new course</h2>

              <label>
                Course title
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  required
                />
              </label>

              <label>
                Description
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  required
                  rows="3"
                />
              </label>

              <div className="course-form-grid">
                <label>
                  Category
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                  >
                    <option>JavaScript</option>
                    <option>React.js</option>
                    <option>Node.js</option>
                    <option>Express.js</option>
                    <option>MongoDB</option>
                    <option>SQL</option>
                    <option>DSA</option>
                    <option>Other</option>
                  </select>
                </label>

                <label>
                  Difficulty
                  <select
                    name="level"
                    value={formData.level}
                    onChange={handleChange}
                  >
                    <option>Beginner</option>
                    <option>Intermediate</option>
                    <option>Advanced</option>
                  </select>
                </label>
              </div>

              <label>
                Visibility
                <select
                  name="visibility"
                  value={formData.visibility}
                  onChange={handleChange}
                >
                  <option value="private">Private</option>
                  <option value="public">Public</option>
                </select>
              </label>

              <button type="submit" className="primary-button">
                Create Course
              </button>
            </form>
          )}

          <div className="courses-list">
            {courses.length === 0 ? (
              <div className="courses-empty">
                <span>📖</span>
                <h3>No courses yet</h3>
                <p>
                  Start your learning journey by creating your first course.
                </p>
              </div>
            ) : (
              courses.map((course) => (
                <article
                  className="course-card"
                  key={course.id}
                  onClick={() => setSelectedCourse(course)}
                >
                  <div className="course-card-top">
                    <span className="course-icon">📚</span>
                    <span className={`visibility-tag ${course.visibility}`}>
                      {course.visibility}
                    </span>
                  </div>

                  <p className="eyebrow">{course.category}</p>
                  <h3>{course.title}</h3>
                  <p className="course-description">{course.description}</p>

                  <div className="course-card-footer">
                    <span>{course.level}</span>

                    <button
                      type="button"
                      className="delete-course-button"
                      onClick={(event) => {
                        event.stopPropagation();
                        handleDeleteCourse(course.id);
                      }}
                    >
                      Delete
                    </button>
                  </div>
                </article>
              ))
            )}
          </div>

          <button type="button" className="text-button" onClick={onBack}>
            ← Back to Dashboard
          </button>
        </>
      )}
    </section>
  );
}

export default Courses;
