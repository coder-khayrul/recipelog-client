import React from 'react';
import Container from '../ui/Container';
import SectionHeader from '../ui/SectionHeader';
import MemberCard from '../ui/MemberCard';

const Team = () => {
    return (
        <section className='bg-main-light py-20'>
            <Container>
                <SectionHeader title={"Meet Our Experts"} subTitle={"Our Community"}></SectionHeader>
                <div className="grid gap-10  sm:grid-cols-2 lg:grid-cols-4">
                    <MemberCard 
                    name={"Khayrul Islam"}
                    img={"./image/team-1.jpg"}
                    role={"Founder & CEO"}
                    description={"With a deep love for culinary creativity and a commitment to making cooking accessible to everyone"}
                    fb={"https://www.facebook.com/khayrulislam.fb/"}
                    ln={"https://linkedin.com/in/khayrulislamofficial"}
                    insta={"https://www.instagram.com/khayrulislam__"}
                    />
                    <MemberCard 
                    name={"Milon Chakma"}
                    img={"./image/team-2.jpg"}
                    role={"Founder & CEO"}
                    description={"With a deep love for culinary creativity and a commitment to making cooking accessible to everyone"}
                    fb={"https://www.facebook.com/khayrulislam.fb/"}
                    ln={"https://linkedin.com/in/khayrulislamofficial"}
                    insta={"https://www.instagram.com/khayrulislam__"}
                    />
                    <MemberCard 
                    name={"Abdul Aziz"}
                    img={"./image/team-3.jpg"}
                    role={"Food Enthusiast"}
                    description={"With a deep love for culinary creativity and a commitment to making cooking accessible to everyone"}
                    fb={"https://www.facebook.com/khayrulislam.fb/"}
                    ln={"https://linkedin.com/in/khayrulislamofficial"}
                    insta={"https://www.instagram.com/khayrulislam__"}
                    />
                    <MemberCard 
                    name={"Salman Shikdar"}
                    img={"./image/team-4.jpg"}
                    role={"Manager"}
                    description={"With a deep love for culinary creativity and a commitment to making cooking accessible to everyone"}
                    fb={"https://www.facebook.com/khayrulislam.fb/"}
                    ln={"https://linkedin.com/in/khayrulislamofficial"}
                    insta={"https://www.instagram.com/khayrulislam__"}
                    />
                    
                </div>
            </Container>
        </section>
    );
};

export default Team;