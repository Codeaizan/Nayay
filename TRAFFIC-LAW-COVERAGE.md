# Traffic-law corpus coverage

This is the local index inventory for the December 2026 import. A record is a provision or a curated passage linked to its publisher. Counts do not measure completeness or legal currency.

| Jurisdiction | Indexed records | Official material represented |
| --- | ---: | --- |
| India (central) | 433 | [Motor Vehicles Act, 1988 edition](https://transport.delhi.gov.in/sites/default/files/Transport/generic_multiple_files/mv_act_1988.pdf), [Central Motor Vehicles Rules, 1989 edition](https://staging.parivahan.gov.in/delhitrafficpolice/sites/default/files/uploads/2019/07/Cmvr1989.pdf), [Motor Vehicles (Driving) Regulations, 2017](https://traffic.delhipolice.gov.in/sites/default/files/uploads/2019/07/MVDR.pdf), [2020 Driving Regulations amendment](https://egazette.gov.in/WriteReadData/2020/222008.pdf), and existing dated provisions and official guidance |
| Delhi | 120 | [Delhi Motor Vehicles Rules, 1993](https://traffic.delhipolice.gov.in/sites/default/files/uploads/2019/07/dmvr.pdf) |
| Haryana | 196 | [Haryana Motor Vehicles Rules, 1993](https://hartrans.gov.in/document/haryana-motor-vehicles-rules-1993/) |
| Himachal Pradesh | 113 | [Himachal Pradesh Motor Vehicles Rules, 1999](https://himachal.gov.in/transport/Content/MenuContent?qs=%2BWcLOPiE4QDrMOJ2Kk1v%2Fg%3D%3D) |
| Kerala | 1 | [2024 amendment to Rule 292A](https://mvd.kerala.gov.in/sites/default/files/Downloads/document-2469.pdf#page=2) |
| Maharashtra | 191 | [Maharashtra Motor Vehicles Rules, 1989](https://transport.maharashtra.gov.in/site/upload/gr/the%20maharashtra%20motor%20vehicles%20rules%2C%201989.pdf) |
| Rajasthan | 6 | [Rajasthan Motor Vehicles Rules, 1990, Chapter VIII, Rules 8.1–8.6](https://transport.rajasthan.gov.in/content/dam/transport/transport-dept/pdf/Act%26Rules/ch8.pdf) |
| Tamil Nadu | 1 | [Tamil Nadu Motor Vehicles Rules, 1989, Rule 380](https://tnsta.gov.in/pdfpage/pdfpage_tn_2YxdyJF_2023_03_09.pdf#page=106) |
| **Total** | **1,061** | 1,038 published-edition records and 23 curated records |

The Gazette import captured all 39 base regulation numbers. Regulations 37 and 38 use separate curated entries tied to the 2020 amendment. The Act, CMVR and regional rows came from automated extraction of numbered headings. Provision numbers missed by extraction, schedules, current amendments, vehicle-class exceptions and city-level orders still require review. The published-edition records index bounded text and cite the full PDF and page.

## Unfilled jurisdictions

The admin coverage tracker lists all 36 states and union territories. Twenty-nine currently have no local records. The central material can be found separately. For natural-language questions where a local provision is missing, Ask can show a reviewed central rule with an explicit notice that local additions and exceptions were not verified.

The Rajasthan transport department publishes its control-of-traffic chapter as a scan. Rules 8.1–8.6 were checked against the page images, and the remaining scan was left out of the bulk import. The Tamil Nadu compilation produced unreliable numbering on automated extraction. Assam's police PDF returned an HTTP 404 on direct download. See the official [Rajasthan Acts and Rules directory](https://transport.rajasthan.gov.in/content/transportportal/en/transport/RajasthanActAndrules.html), [Tamil Nadu vehicle rules](https://tnsta.gov.in/pdfpage/pdfpage_tn_2YxdyJF_2023_03_09.pdf), [Assam Transport rules directory](https://comtransport.assam.gov.in/documents-detail/rules) and [National Portal of India state directory](https://www.india.gov.in/directory/web-directory/state-uts).

## Reproduce or extend the import

`backend/official-sources.json` lists the seven input PDFs, extraction page ranges and minimum provision counts. Save each PDF under its manifest key in a local directory. Run the bulk importer, rebuild the index, and restart the running API. The importer atomically regenerates the edition dataset. It skips identities that already have curated entries, which stay in their original files.

~~~powershell
.\.venv\Scripts\python.exe -m backend.bulk_sources backend/official-sources.json .rag-runtime/bulk
.\.venv\Scripts\python.exe -m backend --index
~~~

Use the private dashboard to publish reviewed versions and effective dates. Its duplicate check compares reviewed provisions separately from the edition copy, allowing a verified replacement or amendment while preserving the published document's reference.
