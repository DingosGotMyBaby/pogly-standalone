import { useContext, useState } from "react";
import styled from "styled-components";
import { SpacetimeContext } from "../../Contexts/SpacetimeContext";
import DeleteIcon from "@mui/icons-material/Delete";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import ContentPasteIcon from "@mui/icons-material/ContentPaste";
import FileCopyIcon from "@mui/icons-material/FileCopy";
import FlipIcon from "@mui/icons-material/Flip";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import { SelectedType } from "../../Types/General/SelectedType";
import { Elements, ElementStruct, ImageElementData } from "../../module_bindings";
import { insertElement } from "../../StDB/Reducers/Insert/insertElement";
import { GetMatrixFromElement } from "../../Utility/ConvertCoordinates";
import { OffsetElementForCanvas } from "../../Utility/OffsetElementForCanvas";
import { handleFlipElement } from "../../Utility/ContextMenuMethods";
import { Layouts } from "../../module_bindings";
import { toast } from "react-toastify";
import { Tooltip } from "@mui/material";

interface MobileToolbarProps {
    selected: SelectedType | undefined;
    selectoTargets: Array<SVGElement | HTMLElement>;
    activeLayout: Layouts;
}

export const MobileToolbar = (props: MobileToolbarProps) => {
    const { spacetimeDB } = useContext(SpacetimeContext);
    const { selected, selectoTargets, activeLayout } = props;
    const [isExpanded, setIsExpanded] = useState(false);

    if (!selected) return null;

    const Client = spacetimeDB.Client;

    const handleDelete = () => {
        try {
            selectoTargets.forEach((e) => Client.reducers.deleteElement(Number(e.id)));
        } catch {
            toast.error("Failed to delete element", { position: "bottom-center", theme: "dark", autoClose: 1500 });
        }
    };

    const handleCopy = () => {
        try {
            const element = Client.db.elements.id.find(selected.Elements.id);
            if (element) navigator.clipboard.writeText(JSON.stringify(element));
            toast.success("Copied", { position: "bottom-center", theme: "dark", autoClose: 1000 });
        } catch {
            toast.error("Failed to copy", { position: "bottom-center", theme: "dark", autoClose: 1500 });
        }
    };

    const handleDuplicate = () => {
        try {
            const element = Client.db.elements.id.find(selected.Elements.id);
            if (element) {
                const matrix = GetMatrixFromElement(element.transform) || undefined;
                const transform = OffsetElementForCanvas(element).transform;
                insertElement(Client, element.element, activeLayout, element.transparency, transform, element.clip, matrix);
            }
        } catch {
            toast.error("Failed to duplicate", { position: "bottom-center", theme: "dark", autoClose: 1500 });
        }
    };

    const handleFlipH = () => {
        if (selected.Elements.locked) return;
        handleFlipElement(Client, false, selected.Elements);
    };

    const handleFlipV = () => {
        if (selected.Elements.locked) return;
        handleFlipElement(Client, true, selected.Elements);
    };

    const handleShow = () => {
        try {
            selectoTargets.forEach((e) => Client.reducers.updateElementTransparency(Number(e.id), 100));
        } catch {
            toast.error("Failed to show element", { position: "bottom-center", theme: "dark", autoClose: 1500 });
        }
    };

    const handleHide = () => {
        try {
            selectoTargets.forEach((e) => Client.reducers.updateElementTransparency(Number(e.id), 0));
        } catch {
            toast.error("Failed to hide element", { position: "bottom-center", theme: "dark", autoClose: 1500 });
        }
    };

    return (
        <ToolbarContainer $expanded={isExpanded}>
            <ToolbarToggle onClick={() => setIsExpanded(!isExpanded)}>
                {isExpanded ? "▼" : "▲"}
            </ToolbarToggle>

            <ToolbarActions $visible={isExpanded}>
                <ActionButton onClick={handleDelete} aria-label="Delete">
                    <DeleteIcon fontSize="small" />
                </ActionButton>
                <ActionButton onClick={handleCopy} aria-label="Copy">
                    <ContentCopyIcon fontSize="small" />
                </ActionButton>
                <ActionButton onClick={handleDuplicate} aria-label="Duplicate">
                    <FileCopyIcon fontSize="small" />
                </ActionButton>
                <ActionButton onClick={handleFlipH} aria-label="Flip Horizontal">
                    <FlipIcon fontSize="small" />
                </ActionButton>
                <ActionButton onClick={handleFlipV} aria-label="Flip Vertical">
                    <FlipIcon fontSize="small" style={{ transform: "rotate(90deg)" }} />
                </ActionButton>
                <ActionButton onClick={handleShow} aria-label="Show">
                    <VisibilityIcon fontSize="small" />
                </ActionButton>
                <ActionButton onClick={handleHide} aria-label="Hide">
                    <VisibilityOffIcon fontSize="small" />
                </ActionButton>
            </ToolbarActions>
        </ToolbarContainer>
    );
};

const ToolbarContainer = styled.div<{ $expanded: boolean }>`
  position: fixed;
  bottom: 16px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 2000000;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
`;

const ToolbarToggle = styled.button`
  width: 48px;
  height: 32px;
  border-radius: 16px;
  border: none;
  background-color: #001529;
  color: #ffffffa6;
  font-size: 16px;
  cursor: pointer;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;

  &:active {
    background-color: #020e1a;
  }
`;

const ToolbarActions = styled.div<{ $visible: boolean }>`
  display: ${({ $visible }) => ($visible ? "flex" : "none")};
  flex-direction: row;
  gap: 4px;
  background-color: #001529;
  border-radius: 12px;
  padding: 8px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.5);
`;

const ActionButton = styled.button`
  width: 44px;
  height: 44px;
  border-radius: 8px;
  border: none;
  background-color: transparent;
  color: #ffffffa6;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;

  &:active {
    background-color: #1667ff;
    color: white;
  }
`;
