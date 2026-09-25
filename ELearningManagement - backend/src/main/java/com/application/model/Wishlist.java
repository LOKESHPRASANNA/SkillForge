package com.application.model;

import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;

/**
 * Wishlist Entity
 * Stores courses added to a user's wishlist.
 * Uses auto-generated ID to allow the same course to be in multiple users' wishlists.
 * Author: Lokesh Prasanna M
 */
@Entity
public class Wishlist 
{
	@Id
	@GeneratedValue(strategy = GenerationType.AUTO)
	private int id;
	private String coursename;
	private String courseid;
	private String likeduser;
	private String likedusertype;
	private String instructorname;
	private String instructorinstitution;
	private String enrolledcount;
	private String coursetype;
	private String websiteurl;
	private String youtubeurl;
	private String skilllevel;
	private String language;
	private String description;
	
	public Wishlist() 
	{
		super();
	}

	public Wishlist(String coursename, String courseid, String likeduser, String likedusertype, String instructorname, String instructorinstitution, String enrolledcount, String coursetype, String websiteurl, String youtubeurl, String skilllevel, String language, String description) 
	{
		super();
		this.coursename = coursename;
		this.courseid = courseid;
		this.likeduser = likeduser;
		this.likedusertype = likedusertype;
		this.instructorname = instructorname;
		this.instructorinstitution = instructorinstitution;
		this.enrolledcount = enrolledcount;
		this.coursetype = coursetype;
		this.websiteurl = websiteurl;
		this.youtubeurl = youtubeurl;
		this.skilllevel = skilllevel;
		this.language = language;
		this.description = description;
	}

	public int getId() { return id; }
	public void setId(int id) { this.id = id; }

	public String getCoursename() 
	{
		return coursename;
	}

	public void setCoursename(String coursename) 
	{
		this.coursename = coursename;
	}

	public String getCourseid() 
	{
		return courseid;
	}

	public void setCourseid(String courseid) 
	{
		this.courseid = courseid;
	}
	
	public String getLikeduser() 
	{
		return likeduser;
	}

	public void setLikeduser(String likeduser) 
	{
		this.likeduser = likeduser;
	}

	public String getLikedusertype() 
	{
		return likedusertype;
	}

	public void setLikedusertype(String likedusertype) 
	{
		this.likedusertype = likedusertype;
	}

	public String getInstructorname() 
	{
		return instructorname;
	}

	public void setInstructorname(String instructorname) 
	{
		this.instructorname = instructorname;
	}

	public String getInstructorinstitution() 
	{
		return instructorinstitution;
	}

	public void setInstructorinstitution(String instructorinstitution) 
	{
		this.instructorinstitution = instructorinstitution;
	}

	public String getEnrolledcount() 
	{
		return enrolledcount;
	}

	public void setEnrolledcount(String enrolledcount) 
	{
		this.enrolledcount = enrolledcount;
	}

	public String getCoursetype() 
	{
		return coursetype;
	}

	public void setCoursetype(String coursetype) 
	{
		this.coursetype = coursetype;
	}
	
	public String getWebsiteurl() 
	{
		return websiteurl;
	}

	public void setWebsiteurl(String websiteurl) 
	{
		this.websiteurl = websiteurl;
	}

	public String getYoutubeurl()
	{
		return youtubeurl;
	}

	public void setYoutubeurl(String youtubeurl)
	{
		this.youtubeurl = youtubeurl;
	}

	public String getSkilllevel() 
	{
		return skilllevel;
	}

	public void setSkilllevel(String skilllevel) 
	{
		this.skilllevel = skilllevel;
	}

	public String getLanguage() 
	{
		return language;
	}

	public void setLanguage(String language) 
	{
		this.language = language;
	}

	public String getDescription() 
	{
		return description;
	}

	public void setDescription(String description) 
	{
		this.description = description;
	}
}
