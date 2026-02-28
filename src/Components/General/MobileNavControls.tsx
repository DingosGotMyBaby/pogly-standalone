import styled from "styled-components";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import HomeIcon from "@mui/icons-material/Home";
import SearchIcon from "@mui/icons-material/Search";
import { ReactZoomPanPinchRef } from "react-zoom-pan-pinch";

interface MobileNavControlsProps {
    transformRef: React.RefObject<ReactZoomPanPinchRef>;
}

export const MobileNavControls = (props: MobileNavControlsProps) => {
    const { transformRef } = props;

    const handleZoomIn = () => {
        if (!transformRef.current) return;
        const { scale } = transformRef.current.instance.transformState;
        const newScale = Math.min(4, scale * 1.3);
        transformRef.current.setTransform(
            transformRef.current.instance.transformState.positionX,
            transformRef.current.instance.transformState.positionY,
            newScale,
            200
        );
    };

    const handleZoomOut = () => {
        if (!transformRef.current) return;
        const { scale } = transformRef.current.instance.transformState;
        const newScale = Math.max(0.05, scale / 1.3);
        transformRef.current.setTransform(
            transformRef.current.instance.transformState.positionX,
            transformRef.current.instance.transformState.positionY,
            newScale,
            200
        );
    };

    const handleHome = () => {
        if (!transformRef.current) return;
        transformRef.current.centerView(0.5, 200);
    };

    const handleSpotlight = () => {
        const modal = document.getElementById("spotlight_modal");
        const search = document.getElementById("spotlight_search") as HTMLInputElement;

        const isModalShowing = modal?.style.display ? true : false;

        if (isModalShowing) {
            modal?.style.removeProperty("display");
        } else {
            modal?.style.setProperty("display", "unset");
            search?.focus();
        }
    };

    return (
        <NavContainer>
            <NavButton onClick={handleZoomIn} aria-label="Zoom In">
                <AddIcon fontSize="small" />
            </NavButton>
            <NavButton onClick={handleZoomOut} aria-label="Zoom Out">
                <RemoveIcon fontSize="small" />
            </NavButton>
            <NavButton onClick={handleHome} aria-label="Center View">
                <HomeIcon fontSize="small" />
            </NavButton>
            <NavButton onClick={handleSpotlight} aria-label="Search">
                <SearchIcon fontSize="small" />
            </NavButton>
        </NavContainer>
    );
};

const NavContainer = styled.div`
  position: fixed;
  bottom: 16px;
  right: 16px;
  z-index: 2000000;
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const NavButton = styled.button`
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: none;
  background-color: #001529;
  color: #ffffffa6;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);

  &:active {
    background-color: #1667ff;
    color: white;
  }
`;
