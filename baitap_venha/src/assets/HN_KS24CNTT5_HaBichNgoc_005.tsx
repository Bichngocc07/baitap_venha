import React, { useState } from "react";

function HN_KS24CNTT5_HaBichNgoc_005() {
  const [warehouses, setWarehouses] = useState<any[]>([]);
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [status, setStatus] = useState("Hoạt động");
  const [error, setError] = useState("");

  const handleAdd = () => {
    if (!name.trim()) {
      setError("Tên kho không được để trống!");
      return;
    }
    setWarehouses([...warehouses, { name, address, status }]);
    setName("");
    setAddress("");
    setStatus("Hoạt động");
    setError("");
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-r from-green-100 to-blue-100">
      <div className="w-full max-w-5xl p-6">
        {/* Header */}
        <div className="bg-green-600 text-white py-4 shadow rounded-t-2xl">
          <h1 className="text-center text-2xl font-bold flex items-center justify-center gap-2">
            <span>🏠 Quản Lý Kho</span>
          </h1>
        </div>

        {/* Nội dung */}
        <div className="bg-white p-6 shadow-lg rounded-b-2xl">
          {/* Form thêm kho */}
          <form
            className="mb-6 flex gap-3 items-center"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="text"
              placeholder="Tên kho"
              className="border p-2 rounded flex-1 focus:ring-2 focus:ring-blue-400"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <input
              type="text"
              placeholder="Địa chỉ"
              className="border p-2 rounded flex-1 focus:ring-2 focus:ring-blue-400"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
            <select
              className="border p-2 rounded focus:ring-2 focus:ring-blue-400"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option>Hoạt động</option>
              <option>Ngừng hoạt động</option>
            </select>
            <button
              type="button"
              onClick={handleAdd}
              className="bg-blue-500 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-600"
            >
              ➕ Thêm
            </button>
          </form>

          {/* Thông báo lỗi */}
          {error && <p className="text-red-500 mb-4">{error}</p>}

          {/* Danh sách kho */}
          <div className="rounded-2xl overflow-hidden shadow">
            <table className="w-full border-collapse text-center">
              <thead className="bg-blue-200">
                <tr>
                  <th className="border px-4 py-2">Tên kho</th>
                  <th className="border px-4 py-2">Địa chỉ</th>
                  <th className="border px-4 py-2">Trạng thái</th>
                </tr>
              </thead>
              <tbody>
                {warehouses.length === 0 ? (
                  <tr>
                    <td colSpan={3} className="py-4 text-gray-500 italic">
                      Chưa có kho nào được thêm
                    </td>
                  </tr>
                ) : (
                  warehouses.map((w, i) => (
                    <tr key={i} className="hover:bg-gray-100">
                      <td className="border px-4 py-2">{w.name}</td>
                      <td className="border px-4 py-2">{w.address}</td>
                      <td className="border px-4 py-2">{w.status}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Phân trang
          <div className="flex justify-center mt-6">
            <nav className="inline-flex space-x-2">
              <button className="px-3 py-1 rounded-lg bg-blue-500 text-white hover:bg-blue-600 shadow">
                ⬅️ Trước
              </button>
              <button className="px-3 py-1 rounded-lg bg-gray-200 hover:bg-gray-300 shadow">
                1
              </button>
              <button className="px-3 py-1 rounded-lg bg-gray-200 hover:bg-gray-300 shadow">
                2
              </button>
              <button className="px-3 py-1 rounded-lg bg-gray-200 hover:bg-gray-300 shadow">
                3
              </button>
              <button className="px-3 py-1 rounded-lg bg-blue-500 text-white hover:bg-blue-600 shadow">
                Sau ➡️
              </button>
            </nav>
          </div> */}
        </div>
      </div>
    </div>
  );
}

export default HN_KS24CNTT5_HaBichNgoc_005;
