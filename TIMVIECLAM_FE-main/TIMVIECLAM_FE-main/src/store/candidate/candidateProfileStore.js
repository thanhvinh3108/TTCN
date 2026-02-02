import { create } from "zustand";
import { persist } from "zustand/middleware";

export const candidateProfileStore = create(
  persist(

    (set) => ({
      user: {

      },

      setUser: (userData) =>
        set((state) => ({
          user: { ...state.user, ...userData }
        })),

      CreateUser: (userData) =>
        set(() => ({
          user: userData
        })),


      setSkills: (skills) => {
        set((state) => ({
          user: {
            ...state.user,
            candidateProfile: {
              ...state.user.candidateProfile,
              skills: skills
            }
          }
        }));
      },

      setInfoJob: (data) => {
        set((state) => ({
          user: {
            ...state.user,
            candidateProfile: {
              ...state.user.candidateProfile,
              ...data
            }
          }
        }))
      },

      //experiences
      setExperiences: (data) => {
        set((state) => ({
          user: {
            ...state.user,
            candidateProfile: {
              ...state.user.candidateProfile,
              experiences: [
                ...state.user.candidateProfile.experiences,
                data
              ]
            }
          }
        }));
      },

      createExperiences: (data) => {
        set((state) => ({
          user: {
            ...state.user,
            candidateProfile: {
              ...state.user.candidateProfile,
              experiences: data
            }
          }
        }));
      },


      updateExperiences: (id, data) => {
        set((state) => ({
          user: {
            ...state.user,
            candidateProfile: {
              ...state.user.candidateProfile,
              experiences: state.user.candidateProfile.experiences.map((edu) =>
                edu.experienceID === id ? { ...edu, ...data } : edu
              ),
            },
          },
        }));
      },


      removeExperiences: (educationID) => {
        set((state) => ({
          user: {
            ...state.user,
            candidateProfile: {
              ...state.user.candidateProfile,
              experiences: state.user.candidateProfile.experiences.filter(
                (edu) => edu.experienceID !== educationID
              ),
            },
          },
        }));
      },


      //education
      setEducation: (data) => {
        set((state) => ({
          user: {
            ...state.user,
            candidateProfile: {
              ...state.user.candidateProfile,
              educations: [
                ...state.user.candidateProfile.educations,
                data
              ]
            }
          }
        }));
      },

      createEducation: (data) => {
        set((state) => ({
          user: {
            ...state.user,
            candidateProfile: {
              ...state.user.candidateProfile,
              educations: data
            }
          }
        }));
      },


      updateEducation: (id, data) => {
        set((state) => ({
          user: {
            ...state.user,
            candidateProfile: {
              ...state.user.candidateProfile,
              educations: state.user.candidateProfile.educations.map((edu) =>
                edu.educationID === id ? { ...edu, ...data } : edu
              ),
            },
          },
        }));
      },


      removeEducation: (educationID) => {
        set((state) => ({
          user: {
            ...state.user,
            candidateProfile: {
              ...state.user.candidateProfile,
              educations: state.user.candidateProfile.educations.filter(
                (edu) => edu.educationID !== educationID
              ),
            },
          },
        }));
      },

      clearUser: () => set({ user: null }),
    }),

    
    { name: "user-store1", getStorage: () => localStorage }
  )
);