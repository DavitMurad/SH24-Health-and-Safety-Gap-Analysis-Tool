import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Navbar from "./Component/Navbar";
import "./css/OverallHomepage.css";
import "./css/PolicyPage.css";
import { useLocation } from 'react-router-dom';
import { useParams } from 'react-router-dom';
import { Link, useNavigate } from "react-router-dom";

interface Category{
    id: number;
    categoryName: string;
    slug: string;
}

function CategoryPage(){
    const { slug } = useParams();
    const [category, setCategory] = useState<Category | null>(null);

    useEffect(() => {
        console.log("Extracted slug:", slug);
        if (slug) {
          fetch(`http://localhost:8080/api/categories/${slug}`)
            .then(response => response.json())
            .then(data => setCategory(data))
            .catch(error => console.error('Error fetching category:', error));
        }
      }, [slug]); // Ad

    return (
        <><div className="navbar">
            <Navbar />
            <div className="d-flex">
                <Link className="btn apply-btn" to="/OverallHomepage" role="button">
                    Home Page
                </Link>
            </div>
        </div>
        <div><a className="back-arrow" href="/DashboardPage"><svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" fill="black" className="bi bi-arrow-left" viewBox="0 0 16 16">
  <path fill-rule="evenodd" d="M15 8a.5.5 0 0 0-.5-.5H2.707l3.147-3.146a.5.5 0 1 0-.708-.708l-4 4a.5.5 0 0 0 0 .708l4 4a.5.5 0 0 0 .708-.708L2.707 8.5H14.5A.5.5 0 0 0 15 8"/>
</svg></a>
<div className="category-name">{category?.categoryName}</div>
        </div>
        <div>
            <table className="pol-table"><tr>
                <th>Health and Safety Policy</th>
                <th id="ec">Exceptional Compliance</th>
                <th id="gc">Good Compliance</th>
                <th id="bc">Basic Compliance</th>
                <th id="ni">Needs Improvement</th>
                <th id="u">Unsatisfactory</th>
                <th>Evidenced By</th>
                <th>Improvement Action</th>
                </tr>
                <tr>
                    <td> The organisation has a valid written health and safety policy in place, signed within 12 months, and distributed to all employees.</td>
                    <td>5</td>
                    <td></td>
                    <td></td>
                    <td></td>
                    <td></td>
                    <td><svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" className="bi bi-folder" viewBox="0 0 16 16">
  <path d="M.54 3.87.5 3a2 2 0 0 1 2-2h3.672a2 2 0 0 1 1.414.586l.828.828A2 2 0 0 0 9.828 3h3.982a2 2 0 0 1 1.992 2.181l-.637 7A2 2 0 0 1 13.174 14H2.826a2 2 0 0 1-1.991-1.819l-.637-7a2 2 0 0 1 .342-1.31zM2.19 4a1 1 0 0 0-.996 1.09l.637 7a1 1 0 0 0 .995.91h10.348a1 1 0 0 0 .995-.91l.637-7A1 1 0 0 0 13.81 4zm4.69-1.707A1 1 0 0 0 6.172 2H2.5a1 1 0 0 0-1 .981l.006.139q.323-.119.684-.12h5.396z"/>
</svg></td>
                    <td className="improvement">View</td>
                </tr>
                <tr>
                    <td> The organisation understands its responsibilities for H&S towards employees, customers, visitors and members of the public and this is made clear within the written health and safety policy.</td>
                    <td></td>
                    <td>4</td>
                    <td></td>
                    <td></td>
                    <td></td>
                    <td><svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" className="bi bi-folder" viewBox="0 0 16 16">
  <path d="M.54 3.87.5 3a2 2 0 0 1 2-2h3.672a2 2 0 0 1 1.414.586l.828.828A2 2 0 0 0 9.828 3h3.982a2 2 0 0 1 1.992 2.181l-.637 7A2 2 0 0 1 13.174 14H2.826a2 2 0 0 1-1.991-1.819l-.637-7a2 2 0 0 1 .342-1.31zM2.19 4a1 1 0 0 0-.996 1.09l.637 7a1 1 0 0 0 .995.91h10.348a1 1 0 0 0 .995-.91l.637-7A1 1 0 0 0 13.81 4zm4.69-1.707A1 1 0 0 0 6.172 2H2.5a1 1 0 0 0-1 .981l.006.139q.323-.119.684-.12h5.396z"/>
</svg></td>
                    <td className="improvement">View</td>
                </tr>
                <tr>
                    <td>The organisation regard the health and safety of employees as an important business objective and this is made clear within the written health and safety policy.</td>
                    <td></td>
                    <td></td>
                    <td>3</td>
                    <td></td>
                    <td></td>
                    <td><svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" className="bi bi-folder" viewBox="0 0 16 16">
  <path d="M.54 3.87.5 3a2 2 0 0 1 2-2h3.672a2 2 0 0 1 1.414.586l.828.828A2 2 0 0 0 9.828 3h3.982a2 2 0 0 1 1.992 2.181l-.637 7A2 2 0 0 1 13.174 14H2.826a2 2 0 0 1-1.991-1.819l-.637-7a2 2 0 0 1 .342-1.31zM2.19 4a1 1 0 0 0-.996 1.09l.637 7a1 1 0 0 0 .995.91h10.348a1 1 0 0 0 .995-.91l.637-7A1 1 0 0 0 13.81 4zm4.69-1.707A1 1 0 0 0 6.172 2H2.5a1 1 0 0 0-1 .981l.006.139q.323-.119.684-.12h5.396z"/>
</svg></td>
                    <td className="improvement">View</td>
                </tr>
                <tr>
                    <td> The organisation is committed to continuous improvement in health and safety (reducing the number of injuries, cases of work-related ill health, and absences from work and accidental loss) and this is made clear within the written health and safety policy.</td>
                    <td></td>
                    <td></td>
                    <td></td>
                    <td>2</td>
                    <td></td>
                    <td><svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" className="bi bi-folder" viewBox="0 0 16 16">
  <path d="M.54 3.87.5 3a2 2 0 0 1 2-2h3.672a2 2 0 0 1 1.414.586l.828.828A2 2 0 0 0 9.828 3h3.982a2 2 0 0 1 1.992 2.181l-.637 7A2 2 0 0 1 13.174 14H2.826a2 2 0 0 1-1.991-1.819l-.637-7a2 2 0 0 1 .342-1.31zM2.19 4a1 1 0 0 0-.996 1.09l.637 7a1 1 0 0 0 .995.91h10.348a1 1 0 0 0 .995-.91l.637-7A1 1 0 0 0 13.81 4zm4.69-1.707A1 1 0 0 0 6.172 2H2.5a1 1 0 0 0-1 .981l.006.139q.323-.119.684-.12h5.396z"/>
</svg></td>
                    <td className="improvement">View</td>
                </tr>
                <tr>
                    <td>A named Director or Senior Manager has been given overall responsibility for implementing & reviewing the health and safety policy. This is defined within the written health and safety policy.</td>
                    <td></td>
                    <td></td>
                    <td></td>
                    <td></td>
                    <td>1</td>
                    <td><svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" className="bi bi-folder" viewBox="0 0 16 16">
  <path d="M.54 3.87.5 3a2 2 0 0 1 2-2h3.672a2 2 0 0 1 1.414.586l.828.828A2 2 0 0 0 9.828 3h3.982a2 2 0 0 1 1.992 2.181l-.637 7A2 2 0 0 1 13.174 14H2.826a2 2 0 0 1-1.991-1.819l-.637-7a2 2 0 0 1 .342-1.31zM2.19 4a1 1 0 0 0-.996 1.09l.637 7a1 1 0 0 0 .995.91h10.348a1 1 0 0 0 .995-.91l.637-7A1 1 0 0 0 13.81 4zm4.69-1.707A1 1 0 0 0 6.172 2H2.5a1 1 0 0 0-1 .981l.006.139q.323-.119.684-.12h5.396z"/>
</svg></td>
                    <td className="improvement">View</td>
                </tr>
                <tr>
                    <td>The organisation includes a commitment to ensuring that all employees are competent to do their jobs safely and without risks to health and this is made clear within the written health and safety policy.</td>
                    <td></td>
                    <td></td>
                    <td></td>
                    <td></td>
                    <td>1</td>
                    <td><svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" className="bi bi-folder" viewBox="0 0 16 16">
  <path d="M.54 3.87.5 3a2 2 0 0 1 2-2h3.672a2 2 0 0 1 1.414.586l.828.828A2 2 0 0 0 9.828 3h3.982a2 2 0 0 1 1.992 2.181l-.637 7A2 2 0 0 1 13.174 14H2.826a2 2 0 0 1-1.991-1.819l-.637-7a2 2 0 0 1 .342-1.31zM2.19 4a1 1 0 0 0-.996 1.09l.637 7a1 1 0 0 0 .995.91h10.348a1 1 0 0 0 .995-.91l.637-7A1 1 0 0 0 13.81 4zm4.69-1.707A1 1 0 0 0 6.172 2H2.5a1 1 0 0 0-1 .981l.006.139q.323-.119.684-.12h5.396z"/>
</svg></td>
                    <td className="improvement">View</td>
                </tr>
                <tr>
                    <td> The organisation encourages the involvement of employees and safety representatives in the health and safety effort, this is made clear within the written health and safety policy.</td>
                    <td></td>
                    <td></td>
                    <td></td>
                    <td>2</td>
                    <td></td>
                    <td><svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" className="bi bi-folder" viewBox="0 0 16 16">
  <path d="M.54 3.87.5 3a2 2 0 0 1 2-2h3.672a2 2 0 0 1 1.414.586l.828.828A2 2 0 0 0 9.828 3h3.982a2 2 0 0 1 1.992 2.181l-.637 7A2 2 0 0 1 13.174 14H2.826a2 2 0 0 1-1.991-1.819l-.637-7a2 2 0 0 1 .342-1.31zM2.19 4a1 1 0 0 0-.996 1.09l.637 7a1 1 0 0 0 .995.91h10.348a1 1 0 0 0 .995-.91l.637-7A1 1 0 0 0 13.81 4zm4.69-1.707A1 1 0 0 0 6.172 2H2.5a1 1 0 0 0-1 .981l.006.139q.323-.119.684-.12h5.396z"/>
</svg></td>
                    <td className="improvement">View</td>
                </tr>
                <tr>
                    <td> The organisation has detailed the key persons responsible for health and safety within the organisation and this is made clear within the overall written health and safety policy documentation. </td>
                    <td></td>
                    <td></td>
                    <td>3</td>
                    <td></td>
                    <td></td>
                    <td><svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" className="bi bi-folder" viewBox="0 0 16 16">
  <path d="M.54 3.87.5 3a2 2 0 0 1 2-2h3.672a2 2 0 0 1 1.414.586l.828.828A2 2 0 0 0 9.828 3h3.982a2 2 0 0 1 1.992 2.181l-.637 7A2 2 0 0 1 13.174 14H2.826a2 2 0 0 1-1.991-1.819l-.637-7a2 2 0 0 1 .342-1.31zM2.19 4a1 1 0 0 0-.996 1.09l.637 7a1 1 0 0 0 .995.91h10.348a1 1 0 0 0 .995-.91l.637-7A1 1 0 0 0 13.81 4zm4.69-1.707A1 1 0 0 0 6.172 2H2.5a1 1 0 0 0-1 .981l.006.139q.323-.119.684-.12h5.396z"/>
</svg></td>
                    <td className="improvement">View</td>
                </tr>
                <tr>
                    <td> The organisation has detailed the arrangements for the management of health and safety in practice within a documented health and safety management system.</td>
                    <td></td>
                    <td>4</td>
                    <td></td>
                    <td></td>
                    <td></td>
                    <td><svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" className="bi bi-folder" viewBox="0 0 16 16">
  <path d="M.54 3.87.5 3a2 2 0 0 1 2-2h3.672a2 2 0 0 1 1.414.586l.828.828A2 2 0 0 0 9.828 3h3.982a2 2 0 0 1 1.992 2.181l-.637 7A2 2 0 0 1 13.174 14H2.826a2 2 0 0 1-1.991-1.819l-.637-7a2 2 0 0 1 .342-1.31zM2.19 4a1 1 0 0 0-.996 1.09l.637 7a1 1 0 0 0 .995.91h10.348a1 1 0 0 0 .995-.91l.637-7A1 1 0 0 0 13.81 4zm4.69-1.707A1 1 0 0 0 6.172 2H2.5a1 1 0 0 0-1 .981l.006.139q.323-.119.684-.12h5.396z"/>
</svg></td>
                    <td className="improvement">View</td>
                </tr>
                <tr>
                    <td> The organisation reviews its health and safety policy on a regular basis and this can be demonstrated.</td>
                    <td>5</td>
                    <td></td>
                    <td></td>
                    <td></td>
                    <td></td>
                    <td><svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" className="bi bi-folder" viewBox="0 0 16 16">
  <path d="M.54 3.87.5 3a2 2 0 0 1 2-2h3.672a2 2 0 0 1 1.414.586l.828.828A2 2 0 0 0 9.828 3h3.982a2 2 0 0 1 1.992 2.181l-.637 7A2 2 0 0 1 13.174 14H2.826a2 2 0 0 1-1.991-1.819l-.637-7a2 2 0 0 1 .342-1.31zM2.19 4a1 1 0 0 0-.996 1.09l.637 7a1 1 0 0 0 .995.91h10.348a1 1 0 0 0 .995-.91l.637-7A1 1 0 0 0 13.81 4zm4.69-1.707A1 1 0 0 0 6.172 2H2.5a1 1 0 0 0-1 .981l.006.139q.323-.119.684-.12h5.396z"/>
</svg></td>
                    <td className="improvement">View</td>
                </tr>
            </table>
        </div>


            </>
    )
}

export default CategoryPage;