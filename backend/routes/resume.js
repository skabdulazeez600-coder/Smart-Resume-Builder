const express = require("express");
const supabase = require("../supabase");
const authenticateToken = require("../middleware/auth");

const router = express.Router();

router.use(authenticateToken);

router.get("/", async (req, res) => {
    try {
        const { data, error } = await supabase
            .from("resumes")
            .select("id, title, data, created_at, updated_at")
            .eq("user_id", req.user.id)
            .order("updated_at", { ascending: false });

        if (error) {
            return res.status(500).json({
                message: error.message
            });
        }

        res.json({
            resumes: data
        });
    } catch (error) {
        res.status(500).json({
            message: "Unable to fetch resumes."
        });
    }
});

router.get("/:id", async (req, res) => {
    const resumeId = Number(req.params.id);

    if (!Number.isInteger(resumeId)) {
        return res.status(400).json({
            message: "Invalid resume ID."
        });
    }

    const { data, error } = await supabase
        .from("resumes")
        .select("*")
        .eq("id", resumeId)
        .eq("user_id", req.user.id)
        .maybeSingle();

    if (error) {
        return res.status(500).json({
            message: error.message
        });
    }

    if (!data) {
        return res.status(404).json({
            message: "Resume not found."
        });
    }

    res.json({
        resume: data
    });
});

router.post("/", async (req, res) => {
    const { title, data } = req.body;

    if (!data) {
        return res.status(400).json({
            message: "Resume data is required."
        });
    }

    const { data: resume, error } = await supabase
        .from("resumes")
        .insert({
            user_id: req.user.id,
            title: title || "My Resume",
            data
        })
        .select("*")
        .single();

    if (error) {
        return res.status(500).json({
            message: error.message
        });
    }

    res.status(201).json({
        message: "Resume created successfully.",
        resume
    });
});

router.put("/:id", async (req, res) => {
    const resumeId = Number(req.params.id);
    const { title, data } = req.body;

    if (!Number.isInteger(resumeId) || !data) {
        return res.status(400).json({
            message: "Valid resume ID and resume data are required."
        });
    }

    const { data: resume, error } = await supabase
        .from("resumes")
        .update({
            title: title || "My Resume",
            data,
            updated_at: new Date().toISOString()
        })
        .eq("id", resumeId)
        .eq("user_id", req.user.id)
        .select("*")
        .single();

    if (error) {
        return res.status(500).json({
            message: error.message
        });
    }

    res.json({
        message: "Resume updated successfully.",
        resume
    });
});

router.delete("/:id", async (req, res) => {
    const resumeId = Number(req.params.id);

    const { error } = await supabase
        .from("resumes")
        .delete()
        .eq("id", resumeId)
        .eq("user_id", req.user.id);

    if (error) {
        return res.status(500).json({
            message: error.message
        });
    }

    res.json({
        message: "Resume deleted successfully."
    });
});

module.exports = router;
