import { useState } from "react";
import { useNavigate } from "react-router-dom";

import styles from "./Header.module.scss";

import {
  FiBell,
  FiChevronDown,
  FiLogOut,
} from "react-icons/fi";

export default function Header() {
  const navigate = useNavigate();

  const [showDropdown, setShowDropdown] =
    useState(false);

  const handleLogout = () => {
    localStorage.clear();

    navigate("/");
  };

  return (
    <header className={styles.header}>
      <div />

      <div className={styles.rightSection}>
        <button className={styles.notification}>
          <FiBell />
        </button>

        <div className={styles.profileWrapper}>
          <div
            className={styles.profile}
            onClick={() =>
              setShowDropdown(
                !showDropdown
              )
            }
          >
            <img
              src="https://i.pravatar.cc/80"
              alt="profile"
            />

            <div>
              <h4>Alex Wando</h4>
              <span>Admin</span>
            </div>

            <FiChevronDown />
          </div>

          {showDropdown && (
            <div
              className={styles.dropdown}
            >
              <button
                className={
                  styles.logoutBtn
                }
                onClick={
                  handleLogout
                }
              >
                <FiLogOut />
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}