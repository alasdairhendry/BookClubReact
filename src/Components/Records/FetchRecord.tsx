"use client";
import { GETRecord } from "@/app/Services/SearchService";
import Record from "./Record";

export default function FetchRecord() {
    let record = GETRecord("ad51df03-8341-423a-ac38-09ce4845f198");

    return (
        <div>
            <Record record={record} />
        </div>
    );
}