/* eslint-disable no-unused-vars */
import { HiViewColumns } from "react-icons/hi2";
import { IoFilterSharp } from "react-icons/io5";
import { MdDensitySmall } from "react-icons/md";
import { CgExport } from "react-icons/cg";
import { Toolbar } from "@mui/x-data-grid";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Tooltip from "@mui/material/Tooltip";

const tools = [
    { label: "Columns", icon: HiViewColumns },
    { label: "Filter", icon: IoFilterSharp },
    { label: "Density", icon: MdDensitySmall },
    { label: "Export", icon: CgExport },
];

const CustomToolbar = () => {
    return (
        <Toolbar
            sx={{
                justifyContent: "flex-end",
                gap: { xs: 0.5, sm: 1 },
                p: { xs: "4px", sm: "8px" },
                flexWrap: "wrap",
            }}
        >
            {tools.map(({ label, icon: Icon }) => (
                <Tooltip key={label} title={label} arrow>
                    <IconButton
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 1,
                            borderRadius: 2,
                            px: { xs: 0.75, sm: 1.5 },
                            py: 0.5,
                            "&:hover": { backgroundColor: "action.hover" },
                            color: "green",
                        }}
                    >
                        <Icon size={18} />
                        <Typography
                            variant="body2"
                            sx={{
                                display: { xs: "none", sm: "block" },
                                fontWeight: "bold",
                                color: "#9f1239",
                            }}
                        >
                            {label}
                        </Typography>
                    </IconButton>
                </Tooltip>
            ))}
        </Toolbar>
    );
};

export default CustomToolbar;
