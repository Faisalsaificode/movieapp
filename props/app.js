import Student from "./student";

function App(){
    return(
        <>
        <Student stuname = "Alexa" marks={90} />
        <Student stuname = "Gemini" marks={70} />
        <Student stuname = "Google" marks={80} />
        </>
    )
}

export default App;