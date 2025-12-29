import "./ManageItineraries.css";

function ManageItineraries() {
  return (
    <div className="manage-itineraries-page">
      <div className="page-header">
        <h1>Manage Itineraries</h1>
        <p>Plan and manage daily travel schedules</p>
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Package</th>
              <th>Day</th>
              <th>Activity</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>Goa Beach Escape</td>
              <td>Day 1</td>
              <td>Arrival & Beach Visit</td>
              <td className="actions">
                <button className="view">View</button>
                <button className="edit">Edit</button>
                <button className="delete">Delete</button>
              </td>
            </tr>

            <tr>
              <td>Kerala Backwaters</td>
              <td>Day 2</td>
              <td>Houseboat Cruise</td>
              <td className="actions">
                <button className="view">View</button>
                <button className="edit">Edit</button>
                <button className="delete">Delete</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ManageItineraries;
