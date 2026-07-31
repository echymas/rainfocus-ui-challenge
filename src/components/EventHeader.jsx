 function EventHeader(){
    return<>
        <section>
            <div className="row-event-header">
                <div className="col-logo">
                    <img className="event-header-logo" alt="RainFocus Summit Logo" src="/summit-logo-lg.svg"/>
                </div>
                <div className="col-details">
                    <h1>RainFocus Summit</h1>
                    <span>December 15th<br/>Lehi, Utah</span>
                </div>
                <div className="col-btn">
                    <button className="btn-edit-event">Edit event</button>
                </div>
            </div>
            <div className="event-setup">
                <h2>Event setup guide</h2>
                <p>See the available list of modules below. We suggest that you start with the attendee module.</p>
            </div>
        </section>
    </>
}

export default EventHeader