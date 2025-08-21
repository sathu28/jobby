import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'

const failureViewImgUrl = 'https://assets.ccbp.in/frontend/react-js/failure-img.png'
const logoUrl = 'https://assets.ccbp.in/frontend/react-js/logo-img.png'

const JobItemDetails = () => {
  const { id } = useParams()
  const jwtToken = Cookies.get('jwt_token')

  const [jobDetails, setJobDetails] = useState(null)
  const [similarJobs, setSimilarJobs] = useState([])
  const [status, setStatus] = useState('loading') // loading, success, failure

  const fetchJobDetails = async () => {
    setStatus('loading')
    try {
      const response = await fetch(`https://apis.ccbp.in/jobs/${id}`, {
        headers: { Authorization: `Bearer ${jwtToken}` },
      })
      if (!response.ok) throw new Error('Job fetch failed')
      const data = await response.json()

      setJobDetails(data.job_details)
      setSimilarJobs(data.similar_jobs)
      setStatus('success')
    } catch {
      setStatus('failure')
    }
  }

  useEffect(() => {
    fetchJobDetails()
  }, [id])

  if (status === 'loading') {
    return (
      <div data-testid="loader" className="loader-container">
        <Loader type="ThreeDots" color="#0b69ff" height={50} width={50} />
      </div>
    )
  }

  if (status === 'failure') {
    return (
      <div className="failure-view">
        <img src={failureViewImgUrl} alt="failure view" />
        <button type="button" onClick={fetchJobDetails}>
          Retry
        </button>
      </div>
    )
  }

  // Success view
  const {
    company_logo_url,
    title,
    rating,
    location,
    employment_type,
    package_per_annum,
    job_description,
    company_website_url,
    skills,
    life_at_company,
  } = jobDetails

  return (
    <div className="job-details-page">
      <header className="header">
        {/* Logo with alt "website logo" */}
        <Link to="/">
          <img src={logoUrl} alt="website logo" className="logo" />
        </Link>
      </header>

      <main>
        <div className="job-details-container">
          <div className="job-header">
            <img
              src={company_logo_url}
              alt="job details company logo"
              className="company-logo"
            />
            <div>
              <h1>{title}</h1>
              <p>Rating: {rating}</p>
            </div>
          </div>

          <div className="job-info">
            <p>{location}</p>
            <p>{employment_type}</p>
            <p>{package_per_annum}</p>
          </div>

          <hr />

          {/* Four main headings including "Description" */}
          <h1>Description</h1>
          <p>{job_description}</p>
          <a href={company_website_url} target="_blank" rel="noopener noreferrer">
            Visit
          </a>

          <h1>Skills</h1>
          <ul className="skills-list">
            {skills.map(skill => (
              <li key={skill.name}>
                {/* img alt is skill name, src from image_url */}
                <img src={skill.image_url} alt={skill.name} />
                <p>{skill.name}</p>
              </li>
            ))}
          </ul>

          <h1>Life at Company</h1>
          <p>{life_at_company.description}</p>
          <img
            src={life_at_company.image_url}
            alt="life at company"
            className="life-at-company-image"
          />

          <h1>Similar Jobs</h1>
          <ul className="similar-jobs-list">
            {similarJobs.map(job => (
              <li key={job.id} className="similar-job-item">
                <img
                  src={job.company_logo_url}
                  alt="company logo"
                  className="company-logo"
                />
                <h3>{job.title}</h3>
                <p>Rating: {job.rating}</p>
                <p>{job.location}</p>
                <p>{job.employment_type}</p>
                <p>{job.job_description}</p>
              </li>
            ))}
          </ul>
        </div>
      </main>
    </div>
  )
}

export default JobItemDetails
