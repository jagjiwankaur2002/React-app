import { useEffect, useRef } from "react";

function RefDemo(){
    const inputRef = useRef(null);
    const bottomRef = useRef(null);

    useEffect(() => {
        inputRef.current.focus();
    },[]);

    const scrollToBottom = () => {
        bottomRef.current.scrollIntoView({ behaviour : "smooth"});
    }

    return (
        <div className="container my-5">
            <h4 className="mb-4">UseRef Demo</h4>

            <input type="text"
            ref={inputRef}
            className="form-control"
            placeholder="I Get the Focused on load" />

            <div className="text-center mt-4">
                <button
                onClick={scrollToBottom} className="btn btn-success" >
                    Scroll to Bottom
               </button>
            </div>

            <div style={{height : "400px"}}></div>
            <div ref={bottomRef} className="alert alert-info text-center">
                You Reached the Bottom
            </div>
        </div>
    )
}


export default RefDemo