import React from 'react';
import { FaMapMarkerAlt } from 'react-icons/fa';
import { Link } from 'react-router';

const JobCard = ({job}) => {
    const {_id,title,location, jobType, category, applicationDeadline, salaryRange, description, company,company_logo, requirements, responsibilities, status, hr_email, hr_name} = job;
    return (
        <div className="card bg-base-100 w-96 shadow-sm">
 <div className='flex items-center gap-5'>
   <figure>
    <img className='object-cover w-[70px] h-[70px]'
      src={company_logo}/>
  </figure>
  <div>
    <h3 className="text-2xl">{company}</h3>
    <p className='flex items-center gap-2'><FaMapMarkerAlt /> {location}</p>
  </div>
 </div>
  <div className="card-body">
    <h2 className="card-title">
      {title}
      <div className="badge badge-secondary">NEW</div>
    </h2>
    <p>Salary: {salaryRange.min} - {salaryRange.max} {salaryRange.currency}</p>
    <p>{description}</p>
    <div className="card-actions">
      {
        requirements.map((skill, index) =><div key={index} className="badge badge-outline">{skill}</div> )
      }
      
      
    </div>
  </div>
  <div className="card-actions justify-end">
      <Link to={`/jobs/${_id}`}><button className="btn btn-primary">Show Details</button></Link>
    </div>
</div>
    );
};

export default JobCard;