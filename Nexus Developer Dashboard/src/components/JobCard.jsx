function JobCard({ job }){
    return (
        <div className="job-card">
            <h2>{job.title}</h2>
        <span>{job.company}</span> | 
         <span>{job.location}</span>
                <p className="sal" >{job.salary}</p>

        </div>
    )
}
export default JobCard;