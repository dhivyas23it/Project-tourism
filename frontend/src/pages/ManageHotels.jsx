import "./ManageHotels.css";

function ManageHotels() {
  return (
    <div className="manage-hotels-page">
      <div className="page-header">
        <h1>Manage Hotels</h1>
        <p>Add, edit or remove hotel listings</p>
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Hotel Name</th>
              <th>City</th>
              <th>Price / Night</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>Sea View Resort</td>
              <td>Goa</td>
              <td>₹4,500</td>
              <td><span className="status active">Active</span></td>
              <td className="actions">
                <button className="view">View</button>
                <button className="edit">Edit</button>
                <button className="delete">Delete</button>
              </td>
            </tr>

            <tr>
              <td>Backwater Bliss</td>
              <td>Kerala</td>
              <td>₹6,000</td>
              <td><span className="status inactive">Inactive</span></td>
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

export default ManageHotels;
