import {useEffect, useState} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import {Link, useHistory} from 'react-router-dom'

const profileApiUrl = 'https://apis.ccbp.in/profile'
const jobsApiUrl = 'https://apis.ccbp.in/jobs'

const noJobsImgUrl = 'https://assets.ccbp.in/frontend/react-js/no-jobs-img.png'
const failureViewImgUrl =
  'https://assets.ccbp.in/frontend/react-js/failure-img.png'

const employmentTypesList = [
  {label: 'Full Time', id: 'FULLTIME'},
  {label: 'Part Time', id: 'PARTTIME'},
  {label: 'Freelance', id: 'FREELANCE'},
  {label: 'Internship', id: 'INTERNSHIP'},
]

const salaryRangesList = [
  {label: '10 LPA and above', id: '1000000'},
  {label: '20 LPA and above', id: '2000000'},
  {label: '30 LPA and above', id: '3000000'},
  {label: '40 LPA and above', id: '4000000'},
]

const Jobs = () => {
  const history = useHistory()
  const [profileData, setProfileData] = useState(null)
  const [jobsList, setJobsList] = useState([])
  const [searchInput, setSearchInput] = useState('')
  const [employmentTypes, setEmploymentTypes] = useState([])
  const [salaryRange, setSalaryRange] = useState('')
  const [isLoadingProfile, setIsLoadingProfile] = useState(true)
  const [isLoadingJobs, setIsLoadingJobs] = useState(true)
  const [profileError, setProfileError] = useState(false)
  const [jobsError, setJobsError] = useState(false)

  const jwtToken = Cookies.get('jwt_token')

  // Fetch profile
  const fetchProfile = async () => {
    setIsLoadingProfile(true)
    setProfileError(false)
    try {
      const response = await fetch(profileApiUrl, {
        headers: {Authorization: `Bearer ${jwtToken}`},
      })
      if (!response.ok) throw new Error('Profile fetch failed')
      const data = await response.json()
      setProfileData(data.profile_details)
    } catch {
      setProfileError(true)
    } finally {
      setIsLoadingProfile(false)
    }
  }

  // Fetch jobs with employment_type, minimum_package, search query params
  const fetchJobs = async () => {
    setIsLoadingJobs(true)
    setJobsError(false)
    try {
      const employmentTypesString = employmentTypes.join(',')
      const url = `${jobsApiUrl}?employment_type=${employmentTypesString}&minimum_package=${salaryRange}&search=${searchInput}`
      const response = await fetch(url, {
        headers: {Authorization: `Bearer ${jwtToken}`},
      })
      if (!response.ok) throw new Error('Jobs fetch failed')
      const data = await response.json()
      setJobsList(data.jobs)
    } catch {
      setJobsError(true)
    } finally {
      setIsLoadingJobs(false)
    }
  }

  useEffect(() => {
    fetchProfile()
  }, [])

  useEffect(() => {
    fetchJobs()
  }, [employmentTypes, salaryRange])

  // Handlers for inputs
  const onChangeSearch = e => setSearchInput(e.target.value)

  // Search button triggers jobs fetch
  const onClickSearch = () => {
    fetchJobs()
  }

  const onChangeEmploymentType = id => {
    setEmploymentTypes(prev => {
      if (prev.includes(id)) return prev.filter(item => item !== id)
      return [...prev, id]
    })
  }

  const onChangeSalaryRange = id => setSalaryRange(id)

  // Profile section render
  const renderProfileSection = () => {
    if (isLoadingProfile) {
      return (
        <div data-testid="loader" className="loader-container">
          <Loader type="ThreeDots" color="#0b69ff" height={50} width={50} />
        </div>
      )
    }
    if (profileError) {
      return (
        <div className="failure-view">
          <button onClick={fetchProfile} type="button">
            Retry
          </button>
        </div>
      )
    }
    return (
      <div className="profile-container">
        {/* Profile image with alt "profile" and src from profile_image_url */}
        <img
          src="https://assets.ccbp.in/frontend/react-js/profile-bg.png"
          alt="profile"
          className="profile-image"
          key={}
        />
        <h1>{profileData.name}</h1>
        <p>{profileData.short_bio}</p>
      </div>
    )
  }

  // Jobs list render
  const renderJobsList = () => {
    if (isLoadingJobs) {
      return (
        <div data-testid="loader" className="loader-container">
          <Loader type="ThreeDots" color="#0b69ff" height={50} width={50} />
        </div>
      )
    }
    if (jobsError) {
      return (
        <div className="failure-view">
          {/* Failure view image with alt="failure view" and given src */}
          <img
            src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
            alt="failure view"
          />
          <button onClick={fetchJobs} type="button">
            Retry
          </button>
        </div>
      )
    }
    if (jobsList.length === 0) {
      return (
        <div className="no-jobs">
          {/* No jobs image with alt "no jobs" */}
          <img src={noJobsImgUrl} alt="no jobs" />
          <p>We could not find any jobs. Try other filters</p>
        </div>
      )
    }
    return (
      <ul className="jobs-list">
        {jobsList.map(job => (
          <li key={job.id} className="job-item">
            <Link to={`/jobs/${job.id}`} className="job-link">
              <div className="job-header">
                <img
                  src={job.company_logo_url}
                  alt="company logo"
                  className="company-logo"
                />
                <div className="job-title-rating">
                  <h3>{job.title}</h3>
                  <p>Rating: {job.rating}</p>
                </div>
              </div>
              <div className="job-info">
                <p>{job.location}</p>
                <p>{job.employment_type}</p>
                <p>{job.package_per_annum}</p>
              </div>
              <hr />
              <p>{job.job_description}</p>
            </Link>
          </li>
        ))}
      </ul>
    )
  }

  return (
    <div className="jobs-page">
      <header className="header">
        <Link to="/">
          {/* Logo with alt "website logo" */}
          <img
            src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
            alt="website logo"
            className="logo"
          />
        </Link>
        <nav>
          <ul className="nav-list">
            <li>
              <Link to="/" className="nav-link">
                Home
              </Link>
            </li>
            <li>
              <Link to="/jobs" className="nav-link">
                Jobs
              </Link>
            </li>
          </ul>
        </nav>
      </header>

      <main className="jobs-main">
        <aside className="filters-section">
          {renderProfileSection()}

          <div className="employment-type-filter">
            <h3>Type of Employment</h3>
            {employmentTypesList.map(type => (
              <div key={type.id}>
                <input
                  type="checkbox"
                  id={type.id}
                  checked={employmentTypes.includes(type.id)}
                  onChange={() => onChangeEmploymentType(type.id)}
                />
                <label htmlFor={type.id}>{type.label}</label>
              </div>
            ))}
          </div>

          <div className="salary-range-filter">
            <h3>Salary Range</h3>
            {salaryRangesList.map(range => (
              <div key={range.id}>
                <input
                  type="radio"
                  id={range.id}
                  name="salary"
                  checked={salaryRange === range.id}
                  onChange={() => onChangeSalaryRange(range.id)}
                />
                <label htmlFor={range.id}>{range.label}</label>
              </div>
            ))}
          </div>
        </aside>

        <section className="jobs-section">
          <div className="search-bar">
            <input
              type="search"
              placeholder="Search"
              value={searchInput}
              onChange={onChangeSearch}
            />
            {/* Search button with testid="searchButton" */}
            <button
              type="button"
              onClick={onClickSearch}
              data-testid="searchButton"
            >
              Search
            </button>
          </div>

          {renderJobsList()}
        </section>
      </main>
    </div>
  )
}

export default Jobs
