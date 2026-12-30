import { useState } from "react";
import axios from "axios";
import * as XLSX from "xlsx";
function App() {

    const [msg, setMsg] = useState("")
    const [status, setStatus] = useState(false)
    const [emaillist, setEmaillist] = useState([])

    function handleMsg(evt){
        setMsg(evt.target.value)
    }
    function handleFile(event){
        const file = event.target.files[0];
    console.log(file);

    const reader = new FileReader();

    reader.onload = function (e) {
        const data = e.target.result;
        const workbook = XLSX.read(data, { type: 'binary' });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        const emaillist = XLSX.utils.sheet_to_json(worksheet, { header: 'A' });
        const totalEmails = emaillist.map(function(item){return item.A})
        console.log(totalEmails);
        setEmaillist(totalEmails)
    }

    reader.readAsBinaryString(file);
    }
    function send(){
        setStatus(true)
        axios.post("https://bulkmail-kby6.onrender.com/sendemail",{msg:msg,emaillist:emaillist})
        .then(function(data){
            if(data.data===true){
                alert("Email sent successfully!")
                setStatus(false)
            }
            else{
                alert("Email not sent!")
            }
        })
    }

  return (
    <div>
        <div className="bg-blue-950 text-white text-center">
            <h1 className="text-4xl font-bold py-4">Bulk Mail</h1>
        </div>
        <div className="bg-blue-800 text-white text-center">
            <h1 className="font-medium font-bold py-4">we can help your business sending multiple emails efficiently</h1>
        </div>
        <div className="bg-blue-600 text-white text-center">
            <h1 className="font-medium font-bold py-4">Drag and drop your email list here</h1>
        </div>
        <div className="bg-blue-400 flex flex-col items-center text-black px-5 py-3">
            <textarea onChange={handleMsg} value={msg} className="w-[80%] h-32 py-2 outline-none px-2 border border-black rounded-md" placeholder="Enter the email text here..."></textarea>
            <div>
                <input type="file" onChange={handleFile} className="border-4 boder-dashed py-4 px-4 mt-5 mb-5"/>
            </div>
            <p className="mb-2">Total Emails in the file: {emaillist.length} </p>
            <div className="bg-blue-600 text-white text-center">
                <button onClick={send} className="bg-blue-950 py-2 px-2 text-white font-medium rounded-md w-fit">
                {status ? 'Sending...' : 'Send Emails'}
            </button>
        </div>
        </div>
        <div className="bg-blue-300 text-white text-center p-8">
            
            </div>
            <div className="bg-blue-200 text-white text-center p-8">
            
            </div>
    </div>
  );
}

export default App;