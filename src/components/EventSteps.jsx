import EventCard from "./EventCard"

function EventSteps(){
    return<>
        <section>
            <div className="steps-header">
                <div><img className="steps-logo" alt="" src="/person-portal.svg"/></div>
                <div><h3>Attendee</h3></div>
            </div>
            <div className="step-1">
                <h4>Step 1: <span>Base settings.</span></h4>
                <div className="base-settings">
                    <div>
                        <h5>General</h5>
                        <p>Define Attendee types & attributes</p>
                    </div>
                    <div>
                        <h5>Title</h5>
                        <p>Description that explains the value goes here. Description that explains the value goes here.</p>
                    </div>
                    <div>
                        <h5>Title</h5>
                        <p>Description that explains the value goes here. Description that explains the value goes here.</p>
                    </div>
                </div>
            </div>
            <div className="step-2">
                <h4>Step 2: <span>Build registration workflows.</span></h4>
                <div className="reg-workflows">
                    <div className="event-cards">
                        <EventCard></EventCard>
                    </div>
                </div>
            </div>
            <div className="step-3">
                <h4>Step 3: <span>Design post-registration experiences.</span></h4>
                <div className="reg-workflows">
                    <div className="event-cards">
                        <button className="event-card">
                            <img className="header-icon" src="/computer.svg" alt=""/>
                            <h5>Attendee Portal</h5>
                            <p>Manage the portal that attendees will see after they've register for your event.</p>
                        </button>
                    </div>
                </div>
            </div>
        </section>
    </>
}

export default EventSteps