import {Bookmark} from 'lucide-react';

export function Job (job) {
    return (
        <>
        <div className="card" id="card">
            <div className="group">
                <div className="top" id="top">
                    <img src={job.logo} alt="company-logo"></img>
                    <button id="btn">Save <Bookmark size={12}/></button>
                </div>

                <div className="center" id="center">
                    <div className="">
                        <h3>{job.company} <span>{job.date}</span></h3>
                        <h2>{job.post}</h2>
                        <div className='tag'>
                            <h4>{job.tag1}</h4>
                            <h4>{job.tag2}</h4>
                        </div>
                    </div>
                </div>
            </div>

            <div className="bottom" id="last">
                <div>
                    <h3>{job.pay}</h3>
                    <p>{job.location}</p>
                </div>
                <button>Apply Now</button>
            </div>
        </div>
        </>
    )

}