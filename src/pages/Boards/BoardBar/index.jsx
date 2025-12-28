import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import DashboardIcon from '@mui/icons-material/Dashboard';
import VpnLockIcon from '@mui/icons-material/VpnLock';
import AddToDriveIcon from '@mui/icons-material/AddToDrive';
import BoltIcon from '@mui/icons-material/Bolt';
import FilterListIcon from '@mui/icons-material/FilterList';
import Avatar from '@mui/material/Avatar';
import AvatarGroup from '@mui/material/AvatarGroup';
import Tooltip from '@mui/material/Tooltip';
import Button from '@mui/material/Button';
import PersonAddIcon from '@mui/icons-material/PersonAdd';

const MENU_STYLES = {
    color: 'primary.main',
    bgcolor: 'white',
    border: 'none',
    paddingX: '5px',
    borderRadius: '4px',
    '& .MuiSvgIcon-root': {
        color: 'primary.main',
    },
    '&:hover': {
        bgcolor: 'primary.50',
    },
};
function BoardBar(props) {
    return (
        <Box
            sx={{
                width: '100%',
                height: '58px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 2,
                paddingX: 2,
                bgcolor: 'white',
            }}
        >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Chip
                    sx={MENU_STYLES}
                    icon={<DashboardIcon />}
                    label="AnhLove"
                    clickable
                    // onClick={() => {}}
                />
                <Chip
                    sx={MENU_STYLES}
                    icon={<VpnLockIcon />}
                    label="Public/Private Workspace"
                    clickable
                    // onClick={() => {}}
                />
                <Chip
                    sx={MENU_STYLES}
                    icon={<AddToDriveIcon />}
                    label="Add To Google Drive"
                    clickable
                    // onClick={() => {}}
                />
                <Chip
                    sx={MENU_STYLES}
                    icon={<BoltIcon />}
                    label="Automation"
                    clickable
                    // onClick={() => {}}
                />
                <Chip
                    sx={MENU_STYLES}
                    icon={<FilterListIcon />}
                    label="Filters"
                    clickable
                    // onClick={() => {}}
                />
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Button variant="outlined" startIcon={<PersonAddIcon />}>
                    Invite
                </Button>
                <AvatarGroup
                    max={4}
                    sx={{
                        '& .MuiAvatar-root': {
                            width: 34,
                            height: 34,
                            fontSize: 16,
                        },
                    }}
                >
                    <Tooltip title="anhlove">
                        <Avatar
                            alt="Anh Love"
                            src="https://avatars.githubusercontent.com/u/170194756?s=400&u=cab0677dcfb0eb6b657c0f35fa92bbd86f13abfe&v=4"
                        />
                    </Tooltip>
                    <Tooltip title="anhlove">
                        <Avatar
                            alt="Anh Love"
                            src="https://i.pinimg.com/736x/0e/49/b7/0e49b7ffb0304c89faa466730904432f.jpg"
                        />
                    </Tooltip>
                    <Tooltip title="anhlove">
                        <Avatar
                            alt="Anh Love"
                            src="https://tse4.mm.bing.net/th/id/OIP.MlUZBmhbmU18lpr4a1-FFwHaNJ?pid=Api&P=0&h=220"
                        />
                    </Tooltip>
                    <Tooltip title="anhlove">
                        <Avatar
                            alt="Anh Love"
                            src="https://avatars.githubusercontent.com/u/170194756?s=400&u=cab0677dcfb0eb6b657c0f35fa92bbd86f13abfe&v=4"
                        />
                    </Tooltip>
                    <Tooltip title="anhlove">
                        <Avatar
                            alt="Anh Love"
                            src="https://avatars.githubusercontent.com/u/170194756?s=400&u=cab0677dcfb0eb6b657c0f35fa92bbd86f13abfe&v=4"
                        />
                    </Tooltip>
                    <Tooltip title="anhlove">
                        <Avatar
                            alt="Anh Love"
                            src="https://avatars.githubusercontent.com/u/170194756?s=400&u=cab0677dcfb0eb6b657c0f35fa92bbd86f13abfe&v=4"
                        />
                    </Tooltip>
                </AvatarGroup>
            </Box>
        </Box>
    );
}

export default BoardBar;
