function Time() {
    let Time = new Date().toLocaleTimeString() + ""
    return(
        <h2>
            {Time}
        </h2>
    );
}

export default Time;