import Image from "next/image";
import { GETRecord } from "Services/search-service";
// import { LogoutForm } from "ui/logout-form";

const testRecord = {
    id: "ad51df03-8341-423a-ac38-09ce4845f198",
    openLibraryId: "/works/OL5738148W",
    title: "The Final Empire",
    author: "Brandon Sanderson",
    coverUrl: "https://covers.openlibrary.org/b/id/14837620-L.jpg",
    publicationYear: null,
    pageCountAverage: 671,
    subjects: [
        "Courts and courtiers",
        "Women revolutionaries",
        "Fiction",
        "Fiction, fantasy, general",
        "Fantasy",
        "Adventure",
        "Magic",
        "Thieves",
        "Nobility",
        "Covert Operations",
        "Mystical powers",
        "Upraising",
        "Fiction, fantasy, epic",
        "Epic",
        "Fantasy fiction",
        "Good and evil",
        "Slaves",
        "Fantasía",
        "Ficción",
        "Magia",
        "Adulto"
    ],
    "isbNs": []
};

console.log("hey");

const fetchedRecord = GETRecord("ad51df03-8341-423a-ac38-09ce4845f198");

console.log(fetchedRecord);

export default function Home() {
    return (<>

        {/* <FetchRecord /> */}

        {/* <LoginForm /> */}
        {/* <Record record={testRecord} /> */}
        {/* <LogoutForm /> */}
        {/* <div className="mx-auto flex max-w-sm items-center gap-x-4 rounded-xl bg-white p-6 shadow-lg outline outline-black/5 dark:bg-slate-800 dark:shadow-none dark:-outline-offset-1 dark:outline-white/10"> */}
        {/* <img className="size-12 shrink-0" src="/img/logo.svg" alt="ChitChat Logo" /> */}
        {/* <div> */}
        {/* <div className="text-xl font-medium text-black dark:text-white">ChitChat</div> */}
        {/* <p className="text-gray-500 dark:text-gray-400">You have a new message!</p> */}
        {/* </div> */}
        {/* </div> */}

        {/* <ol className="font-mono list-inside list-decimal text-sm/6 text-center sm:text-left">
            <li className="mb-2 tracking-[-.01em]">
                Get started by editing{" "}
                <code className="bg-black/[.05] dark:bg-white/[.06] font-mono font-semibold px-1 py-0.5 rounded">
                    src/app/page.tsx
                </code>
                .
            </li>
            <li className="tracking-[-.01em]">
                Save and see your changes instantly.
            </li>
        </ol> */}

        {/* <div className="flex gap-4 items-center flex-col sm:flex-row">
            <a
                className="rounded-full border border-solid border-transparent transition-colors flex items-center justify-center bg-foreground text-background gap-2 hover:bg-[#383838] dark:hover:bg-[#ccc] font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 sm:w-auto"
                href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
                target="_blank"
                rel="noopener noreferrer"
            >
                <Image
                    className="dark:invert"
                    src="/vercel.svg"
                    alt="Vercel logomark"
                    width={20}
                    height={20}
                />
                Deploy now
            </a>
            <a
                className="rounded-full border border-solid border-black/[.08] dark:border-white/[.145] transition-colors flex items-center justify-center hover:bg-[#f2f2f2] dark:hover:bg-[#1a1a1a] hover:border-transparent font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 w-full sm:w-auto md:w-[158px]"
                href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
                target="_blank"
                rel="noopener noreferrer"
            >
                Read our docs
            </a>
        </div> */}

    </>
    );
}
