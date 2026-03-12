import React from "react";
import { Link, useParams } from "react-router";
import useAuth from "../../hooks/useAuth";
import axios from "axios";
import Swal from "sweetalert2";

const JobApply = () => {
  const { id: jobId } = useParams();
  const { user } = useAuth();
  console.log(jobId, user);

  const handleApplyFormSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    const linkedIn = form.linkedIn.value;
    const github = form.github.value;
    const resume = form.resume.value;
    console.log(`${linkedIn}, \n ${github},\n ${resume}`);

    const application = {
      jobId,
      applicant: user.email,
      linkedIn,
      github,
      resume,
    };
    console.log(application);
    axios
      .post("http://localhost:3000/applications", application, {
        headers: {
          "Content-Type": "application/json",
        },
      })
      .then((res) => {
        console.log(res.data);
        if (res.data.insertedId) {
          Swal.fire({
            position: "top-end",
            icon: "success",
            title: "Your application has been submitted",
            showConfirmButton: false,
            timer: 1500,
          });
        }
      })
      .catch((error) => {
        console.log(error);
      });
  };
  return (
    <div className="text-center">
      <h3 className="text-4xl">
        Apply for this job: <Link to={`/job/${jobId}`}></Link> Details{" "}
      </h3>

      <form onSubmit={handleApplyFormSubmit}>
        <fieldset className="fieldset bg-base-200 border-base-300  rounded-box w-xs mx-auto border p-4 m-5">
          <label className="label">LinkedIn link</label>
          <input
            type="url"
            className="input"
            name="linkedIn"
            placeholder="LinkedIn"
          />

          <label className="label">GitHub link</label>
          <input
            type="url"
            name="github"
            className="input"
            placeholder="GitHub"
          />

          <label className="label">Resume link</label>
          <input
            type="url"
            name="resume"
            className="input"
            placeholder="Resume"
          />
          <input type="submit" className="btn btn-primary" value="Apply" />
        </fieldset>
      </form>
    </div>
  );
};

export default JobApply;
