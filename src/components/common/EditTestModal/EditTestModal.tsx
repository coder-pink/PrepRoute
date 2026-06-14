import Modal from "../Modal";
import styles from "./EditTestModal.module.scss";
import { useState, useEffect } from "react";
import { useTestStore } from "../../../store/testStore";
import { updateTest } from "../../../services/test.service";

import { Input, Radio, Button } from "../../common";

interface EditTestModalProps {
  open: boolean;
  onClose: () => void;
}

export default function EditTestModal({
  open,
  onClose,
}: EditTestModalProps) {
  const {
    testInfo,
    setTestInfo,
  } = useTestStore();

  const [testName, setTestName] =
    useState("");

  const [difficulty, setDifficulty] =
    useState("easy");

    const [wrongMarks, setWrongMarks] =
  useState("-1");

const [unattemptedMarks, setUnattemptedMarks] =
  useState("0");

const [correctMarks, setCorrectMarks] =
  useState("5");

  const [loading, setLoading] =
    useState(false);

useEffect(() => {
  if (testInfo) {
    setTestName(testInfo.name || "");

    setDifficulty(
      testInfo.difficulty || "easy"
    );

    setWrongMarks(
      String(
        testInfo.negative_marks ?? -1
      )
    );

    setUnattemptedMarks(
      String(
        testInfo.unattempted_marks ?? 0
      )
    );

    setCorrectMarks(
      String(
        testInfo.correct_marks ?? 5
      )
    );
  }
}, [testInfo]);

  const handleSave =
    async () => {
      try {
        if (!testInfo?.id) {
          alert(
            "Test ID not found"
          );
          return;
        }

        setLoading(true);

        const payload = {
          name: testName,
          difficulty,
           negative_marks:
    Number(wrongMarks),

  unattempted_marks:
    Number(unattemptedMarks),

  correct_marks:
    Number(correctMarks),
        };

        await updateTest(
          testInfo.id,
          payload
        );

        setTestInfo({
          ...testInfo,
          ...payload,
        });

        alert(
          "Test Updated Successfully"
        );

        onClose();
      } catch (error) {
        console.error(error);

        alert(
          "Failed to update test"
        );
      } finally {
        setLoading(false);
      }
    };

  return (
    <Modal
      open={open}
      onClose={onClose}
    >
      <div className={styles.header}>
        <h2>Edit Test</h2>
      </div>

      <div className={styles.tabs}>
        <button
          className={
            styles.active
          }
        >
          Chapter Wise
        </button>

        <button>PYQ</button>

        <button>
          Mock Test
        </button>
      </div>

      <div className={styles.grid}>
        <Input
          label="Subject"
          value={
            testInfo?.subject ||
            ""
          }
          disabled
        />

        <Input
          label="Name Of Test"
          value={testName}
          onChange={(e) =>
            setTestName(
              e.target.value
            )
          }
        />

        <Input
          label="Topic"
          value={
            testInfo?.topics?.join(
              ", "
            ) || ""
          }
          disabled
        />

        <Input
          label="Sub Topic"
          value={
            testInfo?.sub_topics?.join(
              ", "
            ) || ""
          }
          disabled
        />

        <Input
          label="Duration"
          value={String(
            testInfo?.total_time ||
              ""
          )}
          disabled
        />

        <div>
          <label>
            Difficulty Level
          </label>

          <div
            className={
              styles.radioGroup
            }
          >
            <Radio
              label="Easy"
              checked={
                difficulty ===
                "easy"
              }
              onChange={() =>
                setDifficulty(
                  "easy"
                )
              }
            />

            <Radio
              label="Medium"
              checked={
                difficulty ===
                "medium"
              }
              onChange={() =>
                setDifficulty(
                  "medium"
                )
              }
            />

            <Radio
              label="Difficult"
              checked={
                difficulty ===
                "difficult"
              }
              onChange={() =>
                setDifficulty(
                  "difficult"
                )
              }
            />
          </div>
        </div>
      </div>

      <h3
        className={
          styles.sectionTitle
        }
      >
        Marking Scheme
      </h3>
<div className={styles.markingGrid}>
  <Input
    label="Wrong Answer"
    value={wrongMarks}
    onChange={(e) =>
      setWrongMarks(e.target.value)
    }
  />

  <Input
    label="Unattempted"
    value={unattemptedMarks}
    onChange={(e) =>
      setUnattemptedMarks(
        e.target.value
      )
    }
  />

  <Input
    label="Correct Answer"
    value={correctMarks}
    onChange={(e) =>
      setCorrectMarks(
        e.target.value
      )
    }
  />

  <Input
    label="No. Questions"
    value={String(
      testInfo?.total_questions || ""
    )}
    disabled
  />

  <Input
    label="Total Marks"
    value={String(
      testInfo?.total_marks || ""
    )}
    disabled
  />
</div>

      <div className={styles.footer}>
        <Button
          variant="secondary"
          onClick={onClose}
        >
          Cancel
        </Button>

        <Button
          onClick={handleSave}
          disabled={loading}
        >
          {loading
            ? "Saving..."
            : "Save"}
        </Button>
      </div>
    </Modal>
  );
}