import React, { Suspense } from 'react';
import useAuth from '../../hooks/useAuth';
import MyPostedJobList from './MyPostedJobList';
import { jobCreatedByPromise } from '../../api/jobApi';

const MyPostedJobs = () => {
    const {user} = useAuth();
    return (
        <div>
            <h2 className='text-center text-4xl my-5'>My Posted Jobs</h2>

            <Suspense fallback={'loading your JobList'}>
                <MyPostedJobList  jobsCreatedByPromise={jobCreatedByPromise(user.email)}>

                </MyPostedJobList>
            </Suspense>
        </div>
    );
};

export default MyPostedJobs;