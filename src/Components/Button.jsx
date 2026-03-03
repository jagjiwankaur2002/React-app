function Button({ text, variant })
// text ch albel add hyega te variant ch button 
 {
  return (
    <button className={`btn btn-${variant} me-2`}>
      {text}
    </button>
  );
}

export default Button;