import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import styles from "./PublishTest.module.scss";

import { QuestionSidebar } from "../../features/question/QuestionSidebar";
import { TestSummaryCard } from "../../features/test/TestSummaryCard";

import { useTestStore } from "../../store/testStore";

import {
  getTestById,
  updateTest,
} from "../../services/test.service";

type PublishMode = "now" | "schedule";

export default function PublishTest() {
  const navigate = useNavigate();

  const [mode, setMode] =
    useState<PublishMode>("now");

  const [duration, setDuration] =
    useState("always");

  const [selectedQuestionId, setSelectedQuestionId] =
    useState("");

    const [publishDate, setPublishDate] =
  useState("");

const [publishTime, setPublishTime] =
  useState("");
  const [loading, setLoading] =
    useState(false);

  const {
    testId,
    testInfo,
    questions,
    setTestInfo,
  } = useTestStore();

  useEffect(() => {
    loadTest();
  }, []);

  const loadTest = async () => {
    try {
      if (!testId) return;

      const response =
        await getTestById(testId);

      setTestInfo(
        response.data || response
      );
    } catch (error) {
      console.log(error);
    }
  };

  const handlePublish = async () => {
  try {
    if (!testId) {
      alert("Test not found");
      return;
    }

    setLoading(true);

    let payload: any = {
      status: "live",
    };

    if (mode === "schedule") {
      if (!publishDate || !publishTime) {
        alert(
          "Please select publish date and time"
        );
        return;
      }

      payload = {
        status: "scheduled",
        publish_date: publishDate,
        publish_time: publishTime,
      };
    }

    console.log(
      "Publish Payload:",
      payload
    );

    await updateTest(
      testId,
      payload
    );

    alert(
      mode === "schedule"
        ? "Test Scheduled Successfully"
        : "Test Published Successfully"
    );

    navigate("/dashboard");
  } catch (error: any) {
    console.error(
      error.response?.data || error
    );

    alert(
      error.response?.data?.message ||
        "Failed to publish test"
    );
  } finally {
    setLoading(false);
  }
};
  const sidebarQuestions =
    questions.map((q, index) => ({
      id: q.id,
      title: `Question ${index + 1}`,
      completed: true,
    }));

  return (
    <div className={styles.page}>
      {/* Sidebar */}

      <QuestionSidebar
        questions={sidebarQuestions}
        totalQuestions={
          testInfo?.total_questions ||
          questions.length
        }
        selectedQuestionId={
          selectedQuestionId
        }
        onSelectQuestion={
          setSelectedQuestionId
        }
      />

      {/* Content */}

      <div className={styles.content}>
        <div className={styles.breadcrumb}>
          Test Creation /
          Create Test /
          Question Creation /
          Publish Test
        </div>

        <div
          className={
            styles.successBanner
          }
        >
          <h2>Test Created</h2>

          <span>
            ✓ All Questions Added
          </span>
        </div>

        {/* Test Summary */}

        <TestSummaryCard
          testType={
            testInfo?.type || "-"
          }
          chapter={
            testInfo?.name || "-"
          }
          difficulty={
            testInfo?.difficulty ||
            "-"
          }
          subject={
            testInfo?.subject ||
            "-"
          }
          topics={
            testInfo?.topics || []
          }
          subTopics={
            testInfo?.sub_topics || []
          }
          duration={
            testInfo?.total_time || 0
          }
          questions={
            testInfo?.total_questions ||
            questions.length
          }
          marks={
            testInfo?.total_marks || 0
          }
        />

        {/* Publish Tabs */}

        <div className={styles.tabs}>
          <button
            className={
              mode === "now"
                ? styles.activeTab
                : styles.tab
            }
            onClick={() =>
              setMode("now")
            }
          >
            Publish Now
          </button>

          <button
            className={
              mode === "schedule"
                ? styles.activeTab
                : styles.tab
            }
            onClick={() =>
              setMode("schedule")
            }
          >
            Schedule Publish
          </button>
        </div>

        {/* Schedule Publish */}

{mode === "schedule" && (
  <div className={styles.scheduleGrid}>
    <input
      type="date"
      value={publishDate}
      onChange={(e) =>
        setPublishDate(e.target.value)
      }
    />

    <input
      type="time"
      value={publishTime}
      onChange={(e) =>
        setPublishTime(e.target.value)
      }
    />
  </div>
)}




        {/* Live Until */}

        <div className={styles.section}>
          <h3>Live Until</h3>

          <div
            className={
              styles.durationGrid
            }
          >
            {[
              {
                label:
                  "Always Available",
                value:
                  "always",
              },
              {
                label: "1 Week",
                value: "1week",
              },
              {
                label: "2 Weeks",
                value: "2weeks",
              },
              {
                label: "3 Weeks",
                value: "3weeks",
              },
              {
                label: "1 Month",
                value: "1month",
              },
              {
                label:
                  "Custom Duration",
                value:
                  "custom",
              },
            ].map((item) => (
              <label
                key={item.value}
                className={
                  styles.radioItem
                }
              >
                <input
                  type="radio"
                  name="duration"
                  checked={
                    duration ===
                    item.value
                  }
                  onChange={() =>
                    setDuration(
                      item.value
                    )
                  }
                />

                {item.label}
              </label>
            ))}
          </div>
        </div>

{duration === "custom" && (
  <div className={styles.scheduleGrid}>
    <input
      type="date"
      value={publishDate}
      onChange={(e) =>
        setPublishDate(e.target.value)
      }
    />

    <input
      type="time"
      value={publishTime}
      onChange={(e) =>
        setPublishTime(e.target.value)
      }
    />
  </div>
)}





        {/* Footer */}

        <div className={styles.footer}>
          <button
            className={
              styles.cancelBtn
            }
            onClick={() =>
              navigate(
                "/tests/questions"
              )
            }
          >
            Back
          </button>

          <button
            className={
              styles.confirmBtn
            }
            onClick={
              handlePublish
            }
            disabled={
              loading
            }
          >
            {loading
              ? "Publishing..."
              : "Publish Test"}
          </button>
        </div>
      </div>
    </div>
  );
}