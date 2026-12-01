import { useCallback, useEffect, useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:8082/api/offices";

const getErrorMessage = (error) => {
  if (!error.response) {
    return "Cannot reach the backend. Check that Spring Boot is running on port 8082.";
  }
  if (Array.isArray(error.response.data)) {
    return error.response.data.join("\n");
  }
  if (typeof error.response.data === "string") {
    return error.response.data;
  }
  return "The backend rejected the request with status " + error.response.status + " but sent no message.";
};

function SaveOffice() {
  const [officeName, setOfficeName] = useState("");
  const [officeNumber, setOfficeNumber] = useState("");
  const [offices, setOffices] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [editingId, setEditingId] = useState(null);

  const loadOffices = useCallback(() => {
    axios
      .get(API_URL)
      .then((response) => {
        setOffices(response.data);
      })
      .catch((error) => {
        alert(getErrorMessage(error));
      });
  }, []);

  useEffect(() => {
    loadOffices();
  }, [loadOffices]);

  const validateOffice = () => {
    const validationErrors = [];
    if (!officeName.trim()) {
      validationErrors.push("Office name is required");
    }
    if (!officeNumber || Number(officeNumber) < 1 || !Number.isInteger(Number(officeNumber))) {
      validationErrors.push("Office number must be a positive whole number");
    }
    return validationErrors;
  };

  const saveOffice = () => {
    const validationErrors = validateOffice();
    if (validationErrors.length > 0) {
      alert(validationErrors.join("\n"));
      return;
    }

    const office = {
      name: officeName.trim(),
      officeNumber: Number(officeNumber),
    };

    if (editingId) {
      axios
        .put(API_URL + "/" + editingId, office)
        .then((response) => {
          alert(response.data);
          resetForm();
          loadOffices();
        })
        .catch((error) => {
          alert(getErrorMessage(error));
        });
    } else {
      axios
        .post(API_URL + "/save", office)
        .then((response) => {
          alert(response.data);
          resetForm();
          loadOffices();
        })
        .catch((error) => {
          alert(getErrorMessage(error));
        });
    }
  };

  const resetForm = () => {
    setOfficeName("");
    setOfficeNumber("");
    setEditingId(null);
  };

  const startUpdate = (office) => {
    setEditingId(office.id);
    setOfficeName(office.name);
    setOfficeNumber(String(office.officeNumber));
  };

  const deleteOffice = (office) => {
    if (!window.confirm("Delete office " + office.name + "?")) {
      return;
    }

    axios
      .delete(API_URL + "/" + office.id)
      .then(() => {
        alert("Office deleted successfully");
        if (editingId === office.id) {
          resetForm();
        }
        loadOffices();
      })
      .catch((error) => {
        alert(getErrorMessage(error));
      });
  };

  const filteredOffices = offices.filter((office) => {
    const search = searchText.trim().toLowerCase();
    if (!search) {
      return true;
    }
    return (
      office.name.toLowerCase().includes(search) ||
      String(office.officeNumber).includes(search)
    );
  });

  return (
    <section className="mx-auto w-full max-w-4xl text-center">
      <h1 className="text-2xl font-bold text-slate-900">Save Office</h1>
      <div className="my-4 flex flex-wrap items-center justify-center gap-2.5">
        <label className="font-medium text-slate-700" htmlFor="officeName">Office Name:</label>
        <input
          className="rounded-lg border border-slate-300 bg-white px-3 py-2 outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-200"
          id="officeName"
          name="officeName"
          type="text"
          value={officeName}
          onChange={(event) => setOfficeName(event.target.value)}
        />
        <label className="font-medium text-slate-700" htmlFor="officeNumber">Office Number:</label>
        <input
          className="rounded-lg border border-slate-300 bg-white px-3 py-2 outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-200"
          id="officeNumber"
          name="officeNumber"
          type="number"
          min="1"
          step="1"
          value={officeNumber}
          onChange={(event) => setOfficeNumber(event.target.value)}
        />
        <div className="flex gap-2">
          <button className="rounded-lg bg-sky-600 px-4 py-2 font-semibold text-white hover:bg-sky-700" type="button" onClick={saveOffice}>
            {editingId ? "Update Office" : "Save Office"}
          </button>
          {editingId && (
            <button className="rounded-lg border border-slate-300 px-4 py-2 font-semibold text-slate-700 hover:bg-slate-50" type="button" onClick={resetForm}>
              Cancel Update
            </button>
          )}
        </div>
      </div>

      <h2 className="text-xl font-semibold text-slate-900">Available Offices</h2>
      <div className="my-4 flex flex-wrap items-center justify-center gap-2.5">
        <label className="font-medium text-slate-700" htmlFor="officeSearch">Search:</label>
        <input
          className="rounded-lg border border-slate-300 bg-white px-3 py-2 outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-200"
          id="officeSearch"
          name="officeSearch"
          type="text"
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
        />
      </div>
      <div className="mb-10 overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
      <table className="w-full border-collapse text-left">
        <thead className="bg-slate-50 text-xs uppercase text-slate-500">
          <tr>
            <th className="px-4 py-3">Office Name</th>
            <th className="px-4 py-3">Office Number</th>
            <th className="px-4 py-3">Action</th>
          </tr>
        </thead>
        <tbody>
          {filteredOffices.map((office) => (
            <tr className="border-t border-slate-100 hover:bg-slate-50" key={office.id}>
              <td className="px-4 py-3">{office.name}</td>
              <td className="px-4 py-3">{office.officeNumber}</td>
              <td className="px-4 py-3 whitespace-nowrap">
                <button className="mr-2 rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-semibold hover:bg-slate-100" type="button" onClick={() => startUpdate(office)}>Update</button>
                <button className="rounded-lg bg-red-600 px-3 py-1.5 text-sm font-semibold text-white hover:bg-red-700" type="button" onClick={() => deleteOffice(office)}>Delete</button>
              </td>
            </tr>
          ))}
          {filteredOffices.length === 0 && (
            <tr>
              <td className="px-4 py-6 text-center text-slate-500" colSpan="3">No offices found</td>
            </tr>
          )}
        </tbody>
      </table>
      </div>
    </section>
  );
}

export default SaveOffice;