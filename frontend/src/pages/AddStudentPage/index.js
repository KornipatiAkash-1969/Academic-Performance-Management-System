import './index.css';

import {
  useState
} from 'react';

import DashboardLayout from '../../components/common/DashboardLayout';

import {
  createStudent
} from '../../services/studentService';

function AddStudentPage() {

  const [formData, setFormData] =
    useState({

      name: '',
      email: '',
      password: '123456',
      role: 'student'

    });

  const [loading, setLoading] =
    useState(false);

  const [createdStudent, setCreatedStudent] =
    useState(null);

  const [showPassword, setShowPassword] =
    useState(false);

  // ======================================
  // HANDLE INPUT
  // ======================================

  const handleChange =
    (e) => {

    setFormData({

      ...formData,

      [e.target.name]:
      e.target.value

    });

  };

  // ======================================
  // SUBMIT FORM
  // ======================================

  const handleSubmit =
    async (e) => {

    e.preventDefault();

    setLoading(true);

    try {

      const response =
        await createStudent({
          ...formData,
          password: formData.password || '123456'
        });

      console.log(response);

      // STORE CREATED STUDENT

      setCreatedStudent(
        response.user
      );

      alert(
        'Student Added Successfully'
      );

      // RESET FORM

      setFormData({

        name: '',
        email: '',
        password: '123456',
        role: 'student'

      });

    } catch (error) {

      console.log(error);

      alert(

        error.response?.data?.message ||

        'Failed To Add Student'

      );

    } finally {

      setLoading(false);

    }

  };

  return (

    <DashboardLayout role="teacher" title="Add Student">


      {/* CONTENT */}

      <div className="student-content">

        {/* TOP */}

        <div className="student-top">

          <h1>
            Add Student
          </h1>

          <p>
            Create new student account
          </p>

        </div>


        {/* FORM */}

        <form
          className="student-form"
          onSubmit={handleSubmit}
        >

          {/* NAME */}

          <div className="input-group">

            <label>
              Student Name
            </label>

            <input
              type="text"
              name="name"
              placeholder="Enter Student Name"
              value={formData.name}
              onChange={handleChange}
              required
            />

          </div>


          {/* EMAIL */}

          <div className="input-group">

            <label>
              Student Email
            </label>

            <input
              type="email"
              name="email"
              placeholder="Enter Student Email"
              value={formData.email}
              onChange={handleChange}
              required
            />

          </div>


          {/* PASSWORD */}

          <div className="input-group">

            <label>
              Password (Default: 123456)
            </label>

            <div className="password-input-wrap">
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                placeholder="Enter Password (default: 123456)"
                value={formData.password}
                onChange={handleChange}
              />
              <button
                type="button"
                className="eye-toggle-btn"
                onClick={() => setShowPassword(!showPassword)}
                title={showPassword ? 'Hide password' : 'Show password'}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                    <line x1="1" y1="1" x2="23" y2="23"></line>
                  </svg>
                ) : (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                    <circle cx="12" cy="12" r="3"></circle>
                  </svg>
                )}
              </button>
            </div>

          </div>


          {/* BUTTON */}

          <button
            type="submit"
            disabled={loading}
          >

            {

              loading
              ? 'Adding Student...'
              : 'Add Student'

            }

          </button>

        </form>


        {/* CREATED STUDENT CARD */}

        {

          createdStudent && (

            <div className="student-card">

              <h2>
                Student Created Successfully
              </h2>

              <div className="student-info">

                <p>

                  <strong>
                    Student ID:
                  </strong>

                  {' '}

                  {createdStudent.student_id}

                </p>

                <p>

                  <strong>
                    Name:
                  </strong>

                  {' '}

                  {createdStudent.name}

                </p>

                <p>

                  <strong>
                    Email:
                  </strong>

                  {' '}

                  {createdStudent.email}

                </p>

                <p>

                  <strong>
                    Role:
                  </strong>

                  {' '}

                  {createdStudent.role}

                </p>

              </div>

            </div>

          )

        }

      </div>

    </DashboardLayout>
  );
}

export default AddStudentPage;