export default function SubjectList({ contentArray }) {

    // const listItems = contentArray.filter(x => x.length < 5).map(content => <li>{content}</li>);
    const tags = contentArray?.filter(x => x.includes(" ") == false).map(content =>
        <p key={content}>
            <span className="bg-yellow-100 text-yellow-800 text-xs font-medium me-2 px-2.5 py-0.5 rounded-sm dark:bg-yellow-900 dark:text-yellow-300">{content}</span>
        </p>
    );
    return <div>{tags}</div>;
}