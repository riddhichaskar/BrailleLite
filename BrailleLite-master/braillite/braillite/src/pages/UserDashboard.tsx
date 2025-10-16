import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { SidebarProvider } from '@/components/ui/sidebar';
import UserSidebar from '@/components/UserSidebar';
import UserHeader from '@/components/UserHeader';
import UserProfile from '@/components/UserProfile';
import UpdateProfile from '@/components/UpdateProfile';
import ChangePassword from '@/components/ChangePassword';
import BrowsePrograms from '@/components/BrowsePrograms';
import UserEnrollments from '@/components/UserEnrollments';
import SupportHelp from '@/components/SupportHelp';

const UserDashboard = () => {
    return (
        <SidebarProvider>
            <div className="min-h-screen flex w-full bg-background">
               <UserSidebar />

                <div className="flex-1 flex flex-col">
                    <UserHeader />

                    <main className="flex-1 overflow-auto">
                        <div className="container mx-auto p-6">
                            <Routes>
                                <Route path="/" element={<UserProfile />} />
                                <Route path="/profile" element={<UserProfile />} />
                                <Route path="/update-profile" element={<UpdateProfile />} />
                                <Route path="/change-password" element={<ChangePassword />} />
                                <Route path="/browse-programs" element={<BrowsePrograms />} />
                                <Route path="/enrollments" element={<UserEnrollments />} />
                                <Route path="/support" element={<SupportHelp />} />
                            </Routes>
                        </div>
                    </main>
                </div>
            </div>
        </SidebarProvider>
    );
};

export default UserDashboard;