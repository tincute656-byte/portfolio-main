import {profile} from '@/data/portfolio'

export function ProfileAvatar({label}: {label: string}) {
    return (
        <div className="profile-avatar" role="img" aria-label={label}>
            <span className="profile-avatar-initials">{profile.initials}</span>
            <i className="profile-avatar-accent" aria-hidden="true" />
        </div>
    )
}
