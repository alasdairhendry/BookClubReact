import RecordImage from "./RecordImage";
import SubjectList from "./SubjectList";

export default function Record({ record }) {

    return (
        <div>
            <RecordImage coverUrl={record.coverUrl} alt="Record Image" />
            <h1>{record.title}</h1>
            <p>{record.author}</p>
            <SubjectList contentArray={record.subjects} />
        </div>
    )
}