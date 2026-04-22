import { jobs } from "../Data";
import JobCard from "./JobCard";
function JobBoard() {
  return (
    <>
    <div className="job-board">
      <h2 className="job-title" >Current Openings</h2>
    </div>
      <div className="job-container">
        {jobs.map((job) => (
          <JobCard key={job.id} job={job} />
        ))}
      </div>
</>
  );
}
export default JobBoard;