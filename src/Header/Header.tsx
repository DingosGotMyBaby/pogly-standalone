import { AppBar, Box, MenuItem, Tab, Tabs, Typography } from "@mui/material";
import { useContext, useEffect, useRef, useState } from "react";
import styled from "styled-components";
import { Navigate, Outlet, useLocation, useNavigate } from "react-router-dom";
import { GuestListContainer } from "../Components/Containers/GuestListContainer";
import { SettingsModal } from "../Components/Modals/SettingModals";
import SecurityIcon from "@mui/icons-material/Security";
import SettingsIcon from "@mui/icons-material/Settings";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import Toolbar from "@mui/material/Toolbar";
import { ModalContext } from "../Contexts/ModalContext";
import { DebugLogger } from "../Utility/DebugLogger";
import { EditorGuidelineModal } from "../Components/Modals/EditorGuidelineModal";
import Dropzone from "react-dropzone";
import { HandleDragAndDropFiles } from "../Utility/HandleDragAndDropFiles";
import { ElementSelectionMenu } from "../Components/ElementSelectionMenu/ElementSelectionMenu";
import SwapHorizIcon from "@mui/icons-material/SwapHoriz";
import { QuickSwapMenu } from "./QuickswapMenu";
import { SpacetimeContext } from "../Contexts/SpacetimeContext";
import { DeviceContext } from "../Contexts/DeviceContext";

export const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const { setModals } = useContext(ModalContext);
  const { spacetimeDB } = useContext(SpacetimeContext);
  const { isTouchDevice } = useContext(DeviceContext);

  const [isRedirecting, setIsRedirecting] = useState(false);
  const [isDroppingSelectionMenu, setIsDroppingSelectionMenu] = useState(false);
  const [quickSwapMenuAnchor, setQuickSwapMenuAnchor] = useState<any>(null);
  const quickSwapMenuOpen = Boolean(quickSwapMenuAnchor);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (location.pathname.startsWith("/overlay") || !spacetimeDB) return;
  }, [spacetimeDB]);

  useEffect(() => {
    if (
      location.pathname !== "/login" &&
      location.pathname !== "/" &&
      !location.pathname.startsWith("/canvas") &&
      !location.pathname.startsWith("/overlay")
    ) {
      setIsRedirecting(true);
      window.location.href = "/";
    }
  }, [location, navigate]);

  const showSettingsMenu = () => {
    DebugLogger("Opening settings modal");
    setModals((oldModals: any) => [...oldModals, <SettingsModal key="settings_modal" />]);
  };

  const showEditorGuidelines = () => {
    DebugLogger("Opening editor guidelines modal");
    setModals((oldModals: any) => [...oldModals, <EditorGuidelineModal key="guideline_modal" />]);
  };

  if (location.pathname === "/canvas" && !spacetimeDB) return <Navigate to="/login" replace />;

  return isRedirecting ? null : location.pathname !== "/canvas" ? (
    <main>
      <Outlet />
    </main>
  ) : (
    <>
      <StyledBox className="canvas-font">
        <AppBar position="static">
          <Toolbar disableGutters sx={{ flexWrap: isTouchDevice ? "wrap" : "nowrap" }}>
            {!isTouchDevice && (
              <Typography
                variant="h6"
                sx={{
                  fontFamily: "monospace",
                  fontWeight: 700,
                  color: "#ffffffa6",
                  minWidth: "218px",
                  textAlign: "center",
                }}
              >
                <span style={{ color: "#ffffffd9" }}>Pogly</span> Standalone
              </Typography>
            )}
            <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
              <Tabs
                value={0}
                sx={{
                  ".Mui-selected": { backgroundColor: "#001529 !important" },
                  ".MuiTabs-indicator": { backgroundColor: "#001529 !important" },
                  minHeight: isTouchDevice ? "44px" : undefined,
                }}
              >
                <StyledTab
                  id="quickswap-button"
                  aria-controls={quickSwapMenuOpen ? "quickswap-menu" : undefined}
                  aria-haspopup="true"
                  aria-expanded={quickSwapMenuOpen ? "true" : undefined}
                  icon={<SwapHorizIcon />}
                  iconPosition="start"
                  label={isTouchDevice ? undefined : "Swap module"}
                  onClick={(event: any) => setQuickSwapMenuAnchor(event.currentTarget)}
                  sx={isTouchDevice ? { minWidth: 44, px: 1 } : {}}
                />
                <StyledTab
                  icon={<SettingsIcon />}
                  iconPosition="start"
                  label={isTouchDevice ? undefined : "Settings"}
                  onClick={showSettingsMenu}
                  sx={isTouchDevice ? { minWidth: 44, px: 1 } : {}}
                />
                <StyledGuidelines
                  icon={<SecurityIcon />}
                  iconPosition="start"
                  label={isTouchDevice ? undefined : "Editor Guidelines"}
                  onClick={showEditorGuidelines}
                  sx={isTouchDevice ? { minWidth: 44, px: 1 } : {}}
                />
              </Tabs>
            </Box>

            {isTouchDevice && (
              <>
                <StyledTab
                  icon={<UploadFileIcon />}
                  iconPosition="start"
                  label={undefined}
                  onClick={() => fileInputRef.current?.click()}
                  sx={{ minWidth: 44, px: 1 }}
                />
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  style={{ display: "none" }}
                  onChange={(e) => {
                    if (e.target.files) {
                      HandleDragAndDropFiles(Array.from(e.target.files), setModals);
                      e.target.value = "";
                    }
                  }}
                />
              </>
            )}

            {!isTouchDevice && <GuestListContainer />}
          </Toolbar>
        </AppBar>

        <Dropzone
          onDrop={(acceptedFiles) => HandleDragAndDropFiles(acceptedFiles, setModals)}
          noClick={true}
          onDragEnter={() => setIsDroppingSelectionMenu(true)}
          onDragLeave={() => setIsDroppingSelectionMenu(false)}
          onDropAccepted={() => setIsDroppingSelectionMenu(false)}
          onDropRejected={() => setIsDroppingSelectionMenu(false)}
        >
          {({ getRootProps }) => (
            <div {...getRootProps()}>
              <ElementSelectionMenu isDropping={isDroppingSelectionMenu} />
            </div>
          )}
        </Dropzone>

        <QuickSwapMenu
          quickSwapMenuAnchor={quickSwapMenuAnchor}
          quickSwapMenuOpen={quickSwapMenuOpen}
          setQuickSwapMenuAnchor={setQuickSwapMenuAnchor}
        />
      </StyledBox>

      <main>
        <Outlet />
      </main>
    </>
  );
};

const StyledBox = styled(Box)`
  width: 100%;
  background-color: #001529;
`;

const StyledTab = styled(Tab)`
  text-transform: none !important;

  &:hover {
    background-color: #020e1a !important;
  }
`;

const StyledGuidelines = styled(Tab)`
  text-transform: none !important;
  color: #e6b559 !important;

  &:hover {
    background-color: #020e1a !important;
  }
`;

const StyledNoOwner = styled(Tab)`
  text-transform: none !important;
  color: red !important;

  border: 1px solid red !important;
  border-radius: 15px !important;

  background-color: #ff00002b !important;

  &:hover {
    background-color: #ff000058 !important;
  }
`;

const StyledMenuItem = styled(MenuItem)`
  &:hover {
    background-color: #ff000058 !important;
  }
`;
