import ProfileCard from './ProfileCard';
import styles from './ProfileList.module.css';

export default function ProfileList({ profiles, onContact }) {
  return (
    <div className={styles.grid}>
      {profiles.map(profile => {
        // If the profile has a note, pass it as children to the card
        if (profile.note) {
          return (
            <ProfileCard key={profile.id} {...profile} onContact={onContact}>
              {profile.note}
            </ProfileCard>
          );
        }
        return <ProfileCard key={profile.id} {...profile} onContact={onContact} />;
      })}
    </div>
  );
}