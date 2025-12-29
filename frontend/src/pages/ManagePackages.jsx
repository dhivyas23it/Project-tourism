import "./ManagePackages.css";

function ManagePackages() {
  return (
    <div className="manage-packages-page">
      <div className="page-header">
        <h1>Manage Packages</h1>
        <p>Create, update or remove travel packages</p>
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Package Name</th>
              <th>Destination</th>
              <th>Duration</th>
              <th>Price</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>Goa Beach Escape</td>
              <td>India</td>
              <td>5D / 4N</td>
              <td>₹18,000</td>
              <td className="actions">
                <button className="view">View</button>
                <button className="edit">Edit</button>
                <button className="delete">Delete</button>
              </td>
            </tr>

            <tr>
              <td>Kerala Backwaters</td>
              <td>India</td>
              <td>6D / 5N</td>
              <td>₹22,000</td>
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

export default ManagePackages;
