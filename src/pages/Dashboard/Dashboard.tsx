import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTestStore } from "../../store/testStore";
import { MainLayout } from "../../components/layout";

import { getTests, deleteTest } from "../../services/test.service";

import styles from "./Dashboard.module.scss";

export default function Dashboard() {
  const navigate = useNavigate();
const { setTestId, setTestInfo } =
  useTestStore();
  const [tests, setTests] = useState<any[]>([]);
  const [search, setSearch] =
  useState("");
  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    fetchTests();
  }, []);

  const fetchTests = async () => {
    try {
      const response =
        await getTests();

      setTests(response.data || []);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
  try {
    await deleteTest(id);

    alert("Test deleted successfully");

    fetchTests();
  } catch (error) {
    alert("Failed to delete test");
    console.log(error);
  }
};

  const filteredTests =
  tests.filter((test) =>
    test.name
      ?.toLowerCase()
      .includes(
        search.toLowerCase()
      )
  );

  return (
    <MainLayout>
    <div className={styles.page}>
  <div className={styles.header}>
    <h1>Tests Dashboard</h1>

    <button
      className={styles.createBtn}
      onClick={() =>
        navigate("/tests/create")
      }
    >
      + Create New Test
    </button>
  </div>

  <div className={styles.searchBar}>
   <input
  type="text"
  placeholder="Search tests..."
  value={search}
  onChange={(e) =>
    setSearch(e.target.value)
  }
/>
  </div>

  {loading ? (
    <p>Loading Tests...</p>
  ) : tests.length === 0 ? (
    <p>No Tests Found</p>
  ) : (
    <table className={styles.table}>
      <thead>
        <tr>
          <th>Name</th>
          <th>Subject</th>
          <th>Status</th>
          <th>Created Date</th>
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>
        {filteredTests.map((test) => (
          <tr key={test.id}>
            <td>{test.name}</td>

            <td>
              {test.subject_name ||
                test.subject ||
                "-"}
            </td>

            <td>
              <span
                className={
                  styles.status
                }
              >
                {test.status}
              </span>
            </td>

            <td>
              {test.created_at
                ? new Date(
                    test.created_at
                  ).toLocaleDateString()
                : "-"}
            </td>

            <td>
              <div
                className={
                  styles.actions
                }
              >
                <button
                  onClick={() => {
      setTestId(test.id);
      setTestInfo(test);

      navigate("/tests/publish");
    }}
                >
                  View
                </button>

                <button
                 onClick={() => {
      setTestId(test.id);
      setTestInfo(test);

      navigate("/tests/questions");
    }}
                >
                  Edit
                </button>

               <button
  className={styles.deleteBtn}
  onClick={() =>
    handleDelete(test.id)
  }
>
  Delete
</button>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )}
</div>
    </MainLayout>
  );
}